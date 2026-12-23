
(function () {
  "use strict";

  const API = "https://api.github.com/repos/PANDEY2009/Gsebmock/git/trees/main?recursive=1";
  const RAW = "https://raw.githubusercontent.com/PANDEY2009/Gsebmock/main/";
  const PER_PAGE = 5;

  const subjects = [
    ["account", "📘 Account"],
    ["statistics", "📗 Statistics"],
    ["ba", "📙 B.A."],
    ["sp", "📕 S.P."],
    ["english", "📒 English"],
    ["hindi", "📓 Hindi"],
    ["economics", "📔 Economics"],
    ["paper-set", "📚 Paper Set"]
  ];

  let allPDFs = [];
  let active = "";
  let count = PER_PAGE;
  let section = null;
  let loading = false;

  function yearOf(name) {
    return (name.match(/20\d{2}/) || ["Other"])[0];
  }

  function isSet(pdf) {
    return pdf.path.toLowerCase().includes("/paper-set/") ||
      /paper[\s._-]*set|set[\s._-]*paper/i.test(pdf.name);
  }

  function subjectOf(path) {
    const folder = path.split("/")[1]?.toLowerCase();
    return subjects.some(s => s[0] === folder && folder !== "paper-set")
      ? folder : "";
  }

  function addStyles() {
    if (document.getElementById("pdf-library-styles")) return;

    const style = document.createElement("style");
    style.id = "pdf-library-styles";

    style.textContent = `
      #pdf-library {
        margin:22px 0;
        padding:16px;
        border-radius:18px;
        background:var(--card-bg,#fff);
        border:1px solid var(--border-color,#ddd);
      }

      #pdf-library .pdf-heading {
        font-size:22px;
        font-weight:800;
        margin:0 0 5px;
      }

      #pdf-library .pdf-subtitle {
        color:var(--muted,#777);
        font-size:13px;
        margin-bottom:16px;
      }

      #pdf-library .pdf-categories {
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:10px;
        margin-bottom:16px;
      }

      #pdf-library .pdf-category {
        padding:14px 5px;
        border-radius:12px;
        border:1px solid var(--border-color,#ddd);
        background:var(--card-bg,#fff);
        color:inherit;
        font-weight:700;
        font-size:14px;
      }

      #pdf-library .pdf-category.active {
        background:var(--primary,#7040a0);
        color:white;
      }

      #pdf-library .pdf-controls {
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:9px;
        margin-bottom:14px;
      }

      #pdf-library .pdf-controls input,
      #pdf-library .pdf-controls select {
        box-sizing:border-box;
        width:100%;
        min-width:0;
        padding:11px;
        border-radius:9px;
        border:1px solid var(--border-color,#ddd);
        background:var(--card-bg,#fff);
        color:inherit;
      }

      #pdf-library .pdf-search {
        grid-column:1/-1;
      }

      #pdf-library .pdf-grid {
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
        gap:12px;
      }

      #pdf-library .pdf-card {
        border:1px solid var(--border-color,#ddd);
        border-radius:13px;
        padding:14px;
        display:flex;
        flex-direction:column;
        gap:10px;
      }

      #pdf-library .pdf-file-title {
        font-weight:700;
        overflow-wrap:anywhere;
      }

      #pdf-library .pdf-meta {
        font-size:12px;
        color:var(--muted,#777);
      }

      #pdf-library .pdf-actions {
        display:flex;
        gap:8px;
        margin-top:auto;
      }

      #pdf-library .pdf-actions a {
        flex:1;
        text-align:center;
        padding:10px 5px;
        border-radius:9px;
        text-decoration:none;
        font-size:13px;
        font-weight:700;
        background:var(--primary,#7040a0);
        color:white;
      }

      #pdf-library .pdf-actions a:last-child {
        background:#16834a;
      }

      #pdf-library .pdf-more {
        width:100%;
        margin-top:14px;
        padding:12px;
        border:0;
        border-radius:10px;
        background:var(--primary,#7040a0);
        color:white;
        font-weight:700;
      }

      #pdf-library .pdf-status {
        padding:15px;
        text-align:center;
        color:var(--muted,#777);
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

      <div class="pdf-status">
        PDF देखने के लिए Subject चुनें या Search करें।
      </div>

      <div class="pdf-grid"></div>
      <button class="pdf-more" hidden>Load More</button>
    `;

    const hero = home.querySelector(".hero-card");

    if (hero) hero.insertAdjacentElement("afterend", section);
    else home.appendChild(section);

    const categories = section.querySelector(".pdf-categories");

    subjects.forEach(([id, label]) => {
      const button = document.createElement("button");
      button.className = "pdf-category";
      button.type = "button";
      button.textContent = label;

      button.addEventListener("click", () => {
        active = active === id ? "" : id;
        count = PER_PAGE;
        updateButtons();
        render();
      });

      categories.appendChild(button);
    });

    section.querySelector(".pdf-search").addEventListener("input", () => {
      count = PER_PAGE;
      render();
    });

    section.querySelector(".pdf-year").addEventListener("change", () => {
      count = PER_PAGE;
      render();
    });

    section.querySelector(".pdf-type").addEventListener("change", () => {
      count = PER_PAGE;
      render();
    });

    section.querySelector(".pdf-more").addEventListener("click", () => {
      count += PER_PAGE;
      render();
    });

    updateButtons();
  }

  function updateButtons() {
    if (!section) return;

    section.querySelectorAll(".pdf-category").forEach((button, i) => {
      button.classList.toggle("active", subjects[i][0] === active);
    });
  }

  function makeCard(pdf) {
    const card = document.createElement("article");
    card.className = "pdf-card";

    const title = document.createElement("div");
    title.className = "pdf-file-title";
    title.textContent = "📄 " + pdf.name;

    const meta = document.createElement("div");
    meta.className = "pdf-meta";
    meta.textContent =
      (isSet(pdf) ? "Paper Set" : "Paper") + " • " + yearOf(pdf.name);

    const actions = document.createElement("div");
    actions.className = "pdf-actions";

    const url = RAW + pdf.path.split("/")
      .map(encodeURIComponent).join("/");

    const read = document.createElement("a");
    read.href = url;
    read.target = "_blank";
    read.rel = "noopener noreferrer";
    read.textContent = "📖 Read PDF";

    const download = document.createElement("a");
    download.href = url;
    download.target = "_blank";
    download.rel = "noopener noreferrer";
    download.download = pdf.name;
    download.textContent = "⬇ Download";

    actions.append(read, download);
    card.append(title, meta, actions);

    return card;
  }

  function updateYears() {
    const select = section.querySelector(".pdf-year");
    const old = select.value;

    const years = [...new Set(allPDFs.map(p => yearOf(p.name)))]
      .filter(y => y !== "Other")
      .sort((a, b) => Number(b) - Number(a));

    select.innerHTML = '<option value="">All Years</option>';

    years.forEach(y => {
      const option = document.createElement("option");
      option.value = y;
      option.textContent = y;
      select.appendChild(option);
    });

    if (years.includes(old)) select.value = old;
  }

  function render() {
    if (!section) return;

    const grid = section.querySelector(".pdf-grid");
    const status = section.querySelector(".pdf-status");
    const more = section.querySelector(".pdf-more");

    const search = section.querySelector(".pdf-search")
      .value.trim().toLowerCase();

    const year = section.querySelector(".pdf-year").value;
    const type = section.querySelector(".pdf-type").value;

    grid.replaceChildren();

    if (!active && !search && !year && !type) {
      status.textContent =
        "PDF देखने के लिए Subject चुनें या Search करें।";
      more.hidden = true;
      return;
    }

    const filtered = allPDFs.filter(pdf => {
      const set = isSet(pdf);

      const categoryMatch = !active ||
        (active === "paper-set"
          ? set
          : subjectOf(pdf.path) === active && !set);

      const typeMatch = !type ||
        (type === "set" ? set : !set);

      const yearMatch = !year || yearOf(pdf.name) === year;

      const searchMatch = !search ||
        pdf.name.toLowerCase().includes(search);

      return categoryMatch && typeMatch &&
        yearMatch && searchMatch;
    });

    // नई से पुरानी तारीख का क्रम
    filtered.sort((a, b) => {
      const yearA = Number(yearOf(a.name)) || 0;
      const yearB = Number(yearOf(b.name)) || 0;
      return yearB - yearA || a.name.localeCompare(b.name);
    });

    filtered.slice(0, count).forEach(pdf => {
      grid.appendChild(makeCard(pdf));
    });

    status.textContent = filtered.length
      ? filtered.length + " PDF मिलीं"
      : "कोई PDF नहीं मिली।";

    more.hidden = filtered.length <= count;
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
        headers: {
          Accept: "application/vnd.github+json"
        }
      });

      if (!response.ok) {
        throw new Error("GitHub API error: " + response.status);
      }

      const data = await response.json();

      if (data.truncated) {
        throw new Error("GitHub file list is too large");
      }

      allPDFs = (data.tree || [])
        .filter(item =>
          item.type === "blob" &&
          item.path.startsWith("PDF/") &&
          item.path.toLowerCase().endsWith(".pdf")
        )
        .map(item => ({
          path: item.path,
          name: item.path.split("/").pop()
        }));

      updateYears();
      render();

    } catch (error) {
      section.querySelector(".pdf-status").textContent =
        "PDF लोड नहीं हुई। Internet या GitHub Folder जाँचें।";

      console.error("PDF Library:", error);

    } finally {
      loading = false;
    }
  }

  function start() {
    loadPDFs();

    setInterval(loadPDFs, 5 * 60 * 1000);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) loadPDFs();
    });

    document.addEventListener("click", event => {
      if (event.target.closest("#brand-home-btn")) {
        setTimeout(loadPDFs, 500);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
