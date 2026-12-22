
(function () {
  "use strict";

  const API = "https://api.github.com/repos/PANDEY2009/Gsebmock/releases/latest";
  const PER_PAGE = 5;

  const subjects = [
    { id: "account", name: "Account", icon: "📘", keys: ["account", "accounts"] },
    { id: "statistics", name: "Statistics", icon: "📗", keys: ["statistics", "stat"] },
    { id: "ba", name: "B.A.", icon: "📙", keys: ["business", "administration"] },
    { id: "sp", name: "S.P.", icon: "📕", keys: ["s.p.", "sp", "secretarial"] },
    { id: "english", name: "English", icon: "📒", keys: ["english"] },
    { id: "hindi", name: "Hindi", icon: "📓", keys: ["hindi"] },
    { id: "economics", name: "Economics", icon: "📔", keys: ["economics"] }
  ];

  let allPDFs = [];
  let activeCategory = "";
  let visibleCount = PER_PAGE;
  let section;
  let loading = false;

  function getSubject(name) {
    const n = name.toLowerCase().replace(/_/g, " ");

    for (const s of subjects) {
      if (s.keys.some(k => n.includes(k))) return s.id;
    }

    return "";
  }

  function isPaperSet(name) {
    return /paper[\s._-]*set|set[\s._-]*paper|set[\s._-]*\d/i.test(name);
  }

  function getYear(name) {
    const match = name.match(/20\d{2}/);
    return match ? match[0] : "Other";
  }

  function formatSize(bytes) {
    if (!bytes) return "PDF";
    return bytes >= 1048576
      ? (bytes / 1048576).toFixed(1) + " MB"
      : (bytes / 1024).toFixed(0) + " KB";
  }

  function addStyles() {
    if (document.getElementById("pdf-library-styles")) return;

    const style = document.createElement("style");
    style.id = "pdf-library-styles";
    style.textContent = `
      #pdf-library {
        margin:22px 0;padding:16px;
        border-radius:18px;
        background:var(--card-bg,#fff);
        border:1px solid var(--border-color,#ddd);
      }
      #pdf-library .pdf-heading {
        font-size:22px;font-weight:800;margin:0 0 5px;
      }
      #pdf-library .pdf-subtitle {
        color:var(--muted,#777);font-size:13px;margin-bottom:16px;
      }
      #pdf-library .pdf-categories {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:10px;margin-bottom:16px;
      }
      #pdf-library .pdf-category {
        padding:14px 8px;border-radius:12px;
        border:1px solid var(--border-color,#ddd);
        background:var(--card-bg,#fff);
        color:inherit;font-weight:700;font-size:14px;
        text-align:center;cursor:pointer;
      }
      #pdf-library .pdf-category.active {
        background:var(--primary,#2563eb);
        color:white;border-color:var(--primary,#2563eb);
      }
      #pdf-library .pdf-controls {
        display:grid;grid-template-columns:1fr 1fr;
        gap:9px;margin-bottom:14px;
      }
      #pdf-library .pdf-controls input,
      #pdf-library .pdf-controls select {
        box-sizing:border-box;width:100%;min-width:0;
        padding:11px;border-radius:9px;
        border:1px solid var(--border-color,#ddd);
        background:var(--card-bg,#fff);color:inherit;
      }
      #pdf-library .pdf-search {grid-column:1/-1;}
      #pdf-library .pdf-grid {
        display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
        gap:12px;
      }
      #pdf-library .pdf-card {
        border:1px solid var(--border-color,#ddd);
        border-radius:13px;padding:14px;
        display:flex;flex-direction:column;gap:10px;
      }
      #pdf-library .pdf-file-title {
        font-weight:700;overflow-wrap:anywhere;
      }
      #pdf-library .pdf-meta {
        font-size:12px;color:var(--muted,#777);
      }
      #pdf-library .pdf-actions {
        display:flex;gap:8px;margin-top:auto;
      }
      #pdf-library .pdf-actions a {
        flex:1;text-align:center;padding:10px 5px;
        border-radius:9px;text-decoration:none;
        font-size:13px;font-weight:700;
        background:var(--primary,#2563eb);color:white;
      }
      #pdf-library .pdf-actions a:last-child {background:#16834a;}
      #pdf-library .pdf-more {
        width:100%;margin-top:14px;padding:12px;
        border:0;border-radius:10px;
        background:var(--primary,#2563eb);
        color:white;font-weight:700;
      }
      #pdf-library .pdf-status {
        padding:15px;text-align:center;color:var(--muted,#777);
      }
    `;
    document.head.appendChild(style);
  }

  function createSection(home) {
    section = document.getElementById("pdf-library");
    if (section) return;

    section = document.createElement("section");
    section.id = "pdf-library";

    section.innerHTML = `
      <h2 class="pdf-heading">📚 PDF Library</h2>
      <div class="pdf-subtitle">GSEB Commerce • Class 12</div>

      <div class="pdf-categories"></div>

      <div class="pdf-controls">
        <input class="pdf-search" type="search"
          placeholder="🔍 PDF खोजें...">

        <select class="pdf-year">
          <option value="">All Years</option>
        </select>

        <select class="pdf-type">
          <option value="">All Papers</option>
          <option value="paper">Paper</option>
          <option value="set">Paper Set</option>
        </select>
      </div>

      <div class="pdf-status">PDF लोड हो रही हैं...</div>
      <div class="pdf-grid"></div>
      <button class="pdf-more" hidden>Load More</button>
    `;

    const hero = home.querySelector(".hero-card");
    if (hero) hero.insertAdjacentElement("afterend", section);
    else home.appendChild(section);

    const categories = section.querySelector(".pdf-categories");

    const options = [
      ...subjects,
      { id: "paper-set", name: "Paper Set", icon: "📚" }
    ];

    options.forEach(item => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pdf-category";
      button.textContent = item.icon + " " + item.name;

      button.addEventListener("click", () => {
        activeCategory = item.id;
        visibleCount = PER_PAGE;
        updateActiveCategory();
        render();
      });

      categories.appendChild(button);
    });

    section.querySelector(".pdf-search")
      .addEventListener("input", () => {
        visibleCount = PER_PAGE;
        render();
      });

    section.querySelector(".pdf-year")
      .addEventListener("change", () => {
        visibleCount = PER_PAGE;
        render();
      });

    section.querySelector(".pdf-type")
      .addEventListener("change", () => {
        visibleCount = PER_PAGE;
        render();
      });

    section.querySelector(".pdf-more")
      .addEventListener("click", () => {
        visibleCount += PER_PAGE;
        render();
      });

    updateActiveCategory();
  }

  function updateActiveCategory() {
    if (!section) return;

    section.querySelectorAll(".pdf-category").forEach(button => {
      const name = button.textContent;
      const item = [
        ...subjects,
        { id: "paper-set", name: "Paper Set", icon: "📚" }
      ].find(x => name === x.icon + " " + x.name);

      button.classList.toggle(
        "active",
        item && item.id === activeCategory
      );
    });
  }

  function makeCard(asset) {
    const card = document.createElement("article");
    card.className = "pdf-card";

    const title = document.createElement("div");
    title.className = "pdf-file-title";
    title.textContent = "📄 " + asset.name;

    const subject = subjects.find(s => s.id === getSubject(asset.name));
    const meta = document.createElement("div");
    meta.className = "pdf-meta";
    meta.textContent =
      (subject ? subject.name : "Paper") + " • " +
      (isPaperSet(asset.name) ? "Paper Set" : "Paper") + " • " +
      getYear(asset.name) + " • " + formatSize(asset.size);

    const actions = document.createElement("div");
    actions.className = "pdf-actions";

    const read = document.createElement("a");
    read.href = asset.browser_download_url;
    read.target = "_blank";
    read.rel = "noopener noreferrer";
    read.textContent = "📖 Read PDF";

    const download = document.createElement("a");
    download.href = asset.browser_download_url;
    download.target = "_blank";
    download.rel = "noopener noreferrer";
    download.download = asset.name;
    download.textContent = "⬇ Download";

    actions.append(read, download);
    card.append(title, meta, actions);
    return card;
  }

  function updateYears() {
    const select = section.querySelector(".pdf-year");
    const current = select.value;

    const years = [...new Set(allPDFs.map(p => getYear(p.name)))]
      .filter(y => y !== "Other")
      .sort((a, b) => b.localeCompare(a));

    select.innerHTML = '<option value="">All Years</option>';

    years.forEach(year => {
      const option = document.createElement("option");
      option.value = year;
      option.textContent = year;
      select.appendChild(option);
    });

    if (years.includes(current)) select.value = current;
  }

  function render() {
    if (!section) return;

    const search = section.querySelector(".pdf-search").value
      .toLowerCase().trim();
    const year = section.querySelector(".pdf-year").value;
    const type = section.querySelector(".pdf-type").value;

    const filtered = allPDFs.filter(pdf => {
      const set = isPaperSet(pdf.name);
      const subject = getSubject(pdf.name);

      const categoryMatch =
        activeCategory === "paper-set"
          ? set
          : activeCategory
            ? subject === activeCategory && !set
            : true;

      const typeMatch =
        !type || (type === "set" ? set : !set);

      return categoryMatch &&
        typeMatch &&
        (!year || getYear(pdf.name) === year) &&
        pdf.name.toLowerCase().includes(search);
    });

    const grid = section.querySelector(".pdf-grid");
    const status = section.querySelector(".pdf-status");
    const more = section.querySelector(".pdf-more");

    grid.replaceChildren();

    filtered.slice(0, visibleCount).forEach(pdf => {
      grid.appendChild(makeCard(pdf));
    });

    status.textContent = filtered.length
      ? filtered.length + " PDF मिलीं"
      : "इस Category में अभी PDF उपलब्ध नहीं है।";

    more.hidden = filtered.length <= visibleCount;
  }

  async function loadPDFs() {
    const home = document.getElementById("view-home");
    if (!home || loading) return;

    loading = true;
    addStyles();
    createSection(home);

    try {
      const response = await fetch(API, {
        cache: "no-store",
        headers: { Accept: "application/vnd.github+json" }
      });

      if (!response.ok) throw new Error("GitHub API error");

      const release = await response.json();

      allPDFs = (release.assets || []).filter(asset =>
        asset.name.toLowerCase().endsWith(".pdf")
      );

      updateYears();
      render();

    } catch (error) {
      section.querySelector(".pdf-status").textContent =
        "PDF लोड नहीं हुई। Internet जाँचें और Refresh करें।";
      console.error("PDF Library:", error);
    } finally {
      loading = false;
    }
  }

  function start() {
    loadPDFs();

    document.addEventListener("click", event => {
      if (event.target.closest("#brand-home-btn")) {
        setTimeout(loadPDFs, 500);
      }
    });

    setInterval(loadPDFs, 5 * 60 * 1000);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) loadPDFs();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
