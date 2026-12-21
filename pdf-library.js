
(function () {
  "use strict";

  const API =
    "https://api.github.com/repos/PANDEY2009/Gsebmock/releases/latest";

  function addStyles() {
    if (document.getElementById("pdf-library-styles")) return;

    const style = document.createElement("style");
    style.id = "pdf-library-styles";
    style.textContent = `
      #pdf-library {
        margin: 22px 0;
        padding: 18px;
        border-radius: 18px;
        background: var(--card-bg, #fff);
        border: 1px solid var(--border-color, #ddd);
      }
      #pdf-library .pdf-heading {
        font-size: 22px;
        font-weight: 800;
        margin: 0 0 5px;
      }
      #pdf-library .pdf-subtitle {
        color: var(--muted, #777);
        font-size: 13px;
        margin-bottom: 16px;
      }
      #pdf-library .pdf-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
        gap: 12px;
      }
      #pdf-library .pdf-card {
        border: 1px solid var(--border-color, #ddd);
        border-radius: 13px;
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      #pdf-library .pdf-file-title {
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      #pdf-library .pdf-meta {
        font-size: 12px;
        color: var(--muted, #777);
      }
      #pdf-library .pdf-actions {
        display: flex;
        gap: 8px;
        margin-top: auto;
      }
      #pdf-library .pdf-actions a {
        flex: 1;
        text-align: center;
        padding: 10px 6px;
        border-radius: 9px;
        text-decoration: none;
        font-size: 13px;
        font-weight: 700;
        background: var(--primary, #2563eb);
        color: white;
      }
      #pdf-library .pdf-actions a:last-child {
        background: #16834a;
      }
      #pdf-library .pdf-status {
        padding: 15px;
        text-align: center;
        color: var(--muted, #777);
      }
    `;
    document.head.appendChild(style);
  }

  function formatSize(bytes) {
    if (!bytes) return "PDF";
    return bytes >= 1048576
      ? (bytes / 1048576).toFixed(1) + " MB"
      : (bytes / 1024).toFixed(0) + " KB";
  }

  function makeCard(asset) {
    const card = document.createElement("article");
    card.className = "pdf-card";

    const title = document.createElement("div");
    title.className = "pdf-file-title";
    title.textContent = "📄 " + asset.name;

    const meta = document.createElement("div");
    meta.className = "pdf-meta";
    meta.textContent = "PDF Document • " + formatSize(asset.size);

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

  async function loadPDFs() {
    const home = document.getElementById("view-home");
    if (!home) return;

    addStyles();

    let section = document.getElementById("pdf-library");

    if (!section) {
      section = document.createElement("section");
      section.id = "pdf-library";
      section.innerHTML = `
        <h2 class="pdf-heading">📚 PDF Library</h2>
        <div class="pdf-subtitle">
          GSEB Commerce • Class 12 Study Materials
        </div>
        <div class="pdf-status">PDF लोड हो रही हैं...</div>
      `;

      const hero = home.querySelector(".hero-card");
      if (hero) {
        hero.insertAdjacentElement("afterend", section);
      } else {
        home.appendChild(section);
      }
    }

    const status = section.querySelector(".pdf-status");

    try {
      const response = await fetch(API, {
        cache: "no-store",
        headers: { Accept: "application/vnd.github+json" }
      });

      if (!response.ok) {
        throw new Error("GitHub Release उपलब्ध नहीं है");
      }

      const release = await response.json();

      const pdfs = (release.assets || []).filter(asset =>
        asset.name.toLowerCase().endsWith(".pdf")
      );

      section.querySelector(".pdf-grid")?.remove();

      if (!pdfs.length) {
        status.textContent = "अभी कोई PDF उपलब्ध नहीं है।";
        return;
      }

      status.remove();

      const grid = document.createElement("div");
      grid.className = "pdf-grid";

      pdfs.forEach(asset => grid.appendChild(makeCard(asset)));

      section.appendChild(grid);

    } catch (error) {
      status.textContent =
        "PDF लोड नहीं हुई। इंटरनेट कनेक्शन जाँचें और फिर Refresh करें।";
      console.error("PDF Library:", error);
    }
  }

  function start() {
    loadPDFs();

    // दोबारा होम पेज खुलने पर सूची अपडेट करें
    document.addEventListener("click", function (event) {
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
