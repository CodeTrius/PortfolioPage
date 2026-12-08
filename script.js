(function () {
  function initTyping() {
    const typingElement = document.getElementById("typing");
    if (!typingElement) return;

    const words = [
      "Engenheiro de Automação.",
      "Analista de Dados.",
      "Desenvolvedor Web e Embarcados.",
      "Projetista de Sistemas e Simulação."
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const currentWord = words[wordIndex];
      const currentText = isDeleting
        ? currentWord.substring(0, charIndex - 1)
        : currentWord.substring(0, charIndex + 1);

      typingElement.textContent = currentText;

      if (!isDeleting && charIndex < currentWord.length) {
        charIndex += 1;
        setTimeout(tick, 95);
      } else if (isDeleting && charIndex > 0) {
        charIndex -= 1;
        setTimeout(tick, 55);
      } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
          wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(tick, isDeleting ? 1400 : 350);
      }
    }

    tick();
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function areaLabelById(areaId) {
    if (typeof AREAS === "undefined") return areaId;
    const found = AREAS.find((a) => a.id === areaId);
    return found ? found.label : areaId;
  }

  function belongsTo(id, ancestor) {
    if (id === ancestor) return true;
    const parent = AREAS.find(area => area.id === id)?.parent;
    return parent ? belongsTo(parent, ancestor) : false;
  }

  function inArea(project, area) {
    return belongsTo(project.area, area) || Object.hasOwn(project.studyLinks || {}, area);
  }

  function renderProjectCard(project, selectedArea) {
    const demoUrl = project.studyLinks?.[selectedArea] || project.demoUrl;
    const tagsHtml = project.tags
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");

    const demoBtn = demoUrl
      ? `<a class="btn btn-primary" href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener">Abrir demo ↗</a>`
      : "";

    const extraBtn = project.extraUrl
      ? `<a class="btn" href="${escapeHtml(project.extraUrl)}" target="_blank" rel="noopener">${escapeHtml(project.extraLabel || "Detalhe")}</a>`
      : "";

    return `
      <article class="card">
        <div class="card-meta">
          <span>${escapeHtml(areaLabelById(project.area))}</span>
          <span class="card-track">${escapeHtml(project.track)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(project.title)}</h3>
        <p class="card-desc">${escapeHtml(project.description)}</p>
        <div class="tags">${tagsHtml}</div>
        <div class="card-actions">
          ${demoBtn}
          ${project.repoUrl ? `<a class="btn" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener">Código</a>` : `<span class="tag">Repositório privado</span>`}
          ${extraBtn}
        </div>
      </article>
    `;
  }

  function initHomePage() {
    const areaGrid = document.getElementById("area-grid");
    const featuredGrid = document.getElementById("featured-grid");
    if (typeof AREAS === "undefined" || typeof PROJECTS === "undefined") return;

    const statsEl = document.getElementById("home-stats");
    if (statsEl) {
      const demos = PROJECTS.filter((p) => Boolean(p.demoUrl)).length;
      statsEl.innerHTML = `
        <span class="stat-pill">${PROJECTS.filter(p => Boolean(p.repoUrl)).length} projetos públicos</span>
        <span class="stat-pill">${AREAS.filter(area => !area.parent).length} áreas técnicas</span>
        <span class="stat-pill">${demos} demos no ar</span>
      `;
    }

    if (areaGrid) {
      areaGrid.innerHTML = AREAS.filter(area => !area.parent).map((area) => {
        const count = PROJECTS.filter((p) => inArea(p, area.id)).length;
        return `
          <a class="card area-card" href="projeto.html?area=${encodeURIComponent(area.id)}">
            <div class="card-meta">
              <span>#${escapeHtml(area.topic)}</span>
              <span class="card-track">${count} projetos</span>
            </div>
            <h3 class="card-title">${escapeHtml(area.label)}</h3>
            <p class="card-desc">${escapeHtml(area.summary)}</p>
          </a>
        `;
      }).join("");
    }

    if (featuredGrid) {
      const featured = PROJECTS.filter((p) => p.featured);
      featuredGrid.innerHTML = featured.map(project => renderProjectCard(project)).join("");
    }
  }

  function initCatalogPage() {
    const grid = document.getElementById("projects-grid");
    const pillsWrap = document.getElementById("area-pills");
    const searchInput = document.getElementById("search-input");
    const demoOnlyCheckbox = document.getElementById("demo-only");
    const countEl = document.getElementById("result-count");
    if (!grid || !pillsWrap || typeof AREAS === "undefined" || typeof PROJECTS === "undefined") {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const validAreaIds = new Set(AREAS.map((a) => a.id));
    let activeArea = params.get("area") || "all";
    if (!validAreaIds.has(activeArea)) activeArea = "all";
    let searchQuery = params.get("q") || "";
    let demoOnly = params.get("demo") === "1";

    if (searchInput) searchInput.value = searchQuery;
    if (demoOnlyCheckbox) demoOnlyCheckbox.checked = demoOnly;

    function syncUrl() {
      const next = new URLSearchParams();
      if (activeArea !== "all") next.set("area", activeArea);
      if (searchQuery.trim()) next.set("q", searchQuery.trim());
      if (demoOnly) next.set("demo", "1");
      const qs = next.toString();
      const newUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, "", newUrl);
    }

    function renderPills() {
      const allBtn = `<button type="button" class="pill-btn ${activeArea === "all" ? "active" : ""}" data-area="all">Todos (${PROJECTS.length})</button>`;
      const areaBtns = AREAS.filter(area => !area.parent).map((area) => {
        const cnt = PROJECTS.filter((p) => inArea(p, area.id)).length;
        const cls = belongsTo(activeArea, area.id) ? "active" : "";
        return `<button type="button" class="pill-btn ${cls}" data-area="${escapeHtml(area.id)}">${escapeHtml(area.label)} (${cnt})</button>`;
      }).join("");
      pillsWrap.innerHTML = allBtn + areaBtns;
      const tracks = document.getElementById("trilhas");
      tracks.replaceChildren();
      if (belongsTo(activeArea, "dados")) {
        for (const area of AREAS.filter(a => a.parent && belongsTo(activeArea, a.parent))) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "pill-btn" + (belongsTo(activeArea, area.id) ? " active" : "");
          const count = PROJECTS.filter(p => inArea(p, area.id)).length;
          button.textContent = area.label + " (" + count + ")";
          button.onclick = () => chooseArea(area.id);
          tracks.append(button);
        }
      }
    }

    function renderProjects() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = PROJECTS.filter((p) => {
        if (activeArea !== "all" && !inArea(p, activeArea)) return false;
        if (demoOnly && !p.demoUrl) return false;
        if (q) {
          const hay = [
            p.name,
            p.title,
            p.track,
            p.description,
            ...AREAS.filter(area => inArea(p, area.id)).map(area => area.label),
            ...p.tags
          ].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (countEl) {
        const areaText = activeArea === "all" ? "todas as áreas" : areaLabelById(activeArea);
        countEl.textContent = `Exibindo ${filtered.length} de ${PROJECTS.length} projetos (${areaText}).`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            Nenhum projeto corresponde aos filtros atuais. Tente limpar a busca ou selecionar outra área.
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(project => renderProjectCard(project, activeArea)).join("");
    }

    function chooseArea(id) {
      activeArea = id;
      renderPills();
      renderProjects();
      syncUrl();
    }

    pillsWrap.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-area]");
      if (!btn) return;
      chooseArea(btn.getAttribute("data-area") || "all");
    });

    if (searchInput) {
      searchInput.addEventListener("input", (ev) => {
        searchQuery = ev.target.value;
        renderProjects();
        syncUrl();
      });
    }

    if (demoOnlyCheckbox) {
      demoOnlyCheckbox.addEventListener("change", (ev) => {
        demoOnly = ev.target.checked;
        renderProjects();
        syncUrl();
      });
    }

    renderPills();
    renderProjects();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTyping();
    initHomePage();
    initCatalogPage();
  });
})();
