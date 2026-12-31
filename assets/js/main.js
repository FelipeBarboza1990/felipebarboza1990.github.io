// Tradução PT/EN e montagem dos cartões de projeto a partir de projects.js.
(function () {
  "use strict";

  const EN = {
    skip: "Skip to content",
    "nav.projects": "Projects",
    "nav.what": "What I do",
    "nav.about": "Background",
    "nav.contact": "Contact",
    "hero.lead": "Python developer focused on back-end, data and AI-powered solutions. I build complete systems, from database modeling to API, dashboard and deployment, with automated tests and documentation.",
    "hero.cta": "See projects",
    "hero.f1": "Technologist degree in Systems Analysis and Development (Estácio, 2026)",
    "hero.f2": "Rio de Janeiro, Brazil · hybrid in Rio or remote",
    "projects.title": "Featured projects",
    "projects.sub": "Every project has open source code, automated tests and documentation. Business-system data is fictitious, created for demonstration.",
    "projects.more": "More projects",
    "what.title": "What I do",
    "what.c1t": "Back-end and APIs",
    "what.c1": "REST APIs with FastAPI, JWT auth, validation, PostgreSQL with migrations, automated tests, Docker and CI-based deployment.",
    "what.c2t": "Data and BI",
    "what.c2": "Python and SQL pipelines, star schemas, dbt, window-function analytics and Power BI dashboards, always starting from the business question.",
    "what.c3t": "Applied AI",
    "what.c3": "Machine learning measured honestly (holdout, backtesting) and generative AI integrated into systems, with privacy and a fallback when the API fails.",
    "stack.title": "Tools",
    "stack.note": "Self-assessed level: Python and Pandas intermediate; SQL and Power BI growing. The other tools appear in the projects above, with public code.",
    "about.title": "Background",
    "about.p1": "Before tech, I worked in operations control for construction and production from 2011 to 2017, as a timekeeper and weighing clerk. Since 2020 I have run TS3 Smart, my own communication-server hosting business.",
    "about.p2": "That shapes how I work: I start from the business problem (who uses it, what they decide and how to measure success) and only then pick the technology. In 2026 I completed my degree in Systems Analysis and Development and have been building complete systems and analyses, published with tests and documentation.",
    "contact.title": "Let's talk",
    "contact.p": "Open to junior Python Developer, Software Developer, API Developer, Systems Analyst, Data Analyst and BI Analyst roles.",
    footer: "Static site published on GitHub Pages.",
    "footer.src": "Source code",
  };
  const UI = {
    pt: { repo: "Código", demo: "Demo online", groups: { data: "Dados e SQL", eng: "Engenharia de dados e automação", ml: "Machine learning", front: "Front-end" } },
    en: { repo: "Code", demo: "Live demo", groups: { data: "Data and SQL", eng: "Data engineering and automation", ml: "Machine learning", front: "Front-end" } },
  };
  const PT = {};
  let lang = "pt";

  const t = (value) => (value && typeof value === "object" ? value[lang] : value);

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === "text") node.textContent = value;
      else node.setAttribute(key, value);
    }
    for (const child of children) if (child) node.appendChild(child);
    return node;
  }

  function links(project) {
    const box = el("div", { class: "links" });
    if (project.demo) {
      box.appendChild(el("a", { class: "btn primary small", href: project.demo, rel: "noopener", text: t(project.demoLabel) || UI[lang].demo }));
    }
    box.appendChild(el("a", { class: "btn small", href: project.repo, rel: "noopener", text: UI[lang].repo }));
    if (project.demoNote) box.appendChild(el("span", { class: "demo-note", text: t(project.demoNote) }));
    return box;
  }

  function tags(stack) {
    return el("ul", { class: "tags" }, stack.map((s) => el("li", { text: s })));
  }

  function featuredCard(project) {
    const media = project.image
      ? el("div", { class: "media" + (project.imagePosition === "top" ? " top" : "") }, [
          el("img", { src: project.image, alt: `${t(project.title)}: ${lang === "pt" ? "captura de tela" : "screenshot"}`, loading: "lazy", width: "720", height: "405" }),
        ])
      : null;
    const highlights = el("ul", { class: "highlights" }, (project.highlights || []).map((h) => el("li", { text: t(h) })));
    return el("article", { class: "card featured-card", id: `p-${project.id}` }, [
      media,
      el("div", { class: "body" }, [
        el("h3", { text: t(project.title) }),
        el("p", { text: t(project.summary) }),
        highlights,
        tags(project.stack),
        links(project),
      ]),
    ]);
  }

  function compactCard(project) {
    return el("article", { class: "card compact" }, [
      el("h4", {}, [el("a", { href: project.demo || project.repo, rel: "noopener", text: t(project.title) })]),
      el("p", { text: t(project.summary) }),
      tags(project.stack),
      el("a", { class: "repo-link", href: project.repo, rel: "noopener", text: `${UI[lang].repo} →` }),
    ]);
  }

  function render() {
    const projects = window.PROJECTS || [];
    const featured = document.getElementById("featured");
    featured.replaceChildren(...projects.filter((p) => p.featured).map(featuredCard));
    const groups = document.getElementById("groups");
    const order = ["data", "eng", "ml", "front"];
    groups.replaceChildren(
      ...order
        .map((g) => [g, projects.filter((p) => p.group === g)])
        .filter(([, list]) => list.length)
        .map(([g, list]) => el("div", { class: "group" }, [el("h4", { class: "group-name", text: UI[lang].groups[g] }), el("div", { class: "grid" }, list.map(compactCard))])),
    );
  }

  function applyLanguage(next) {
    lang = next;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (!(key in PT)) PT[key] = node.textContent;
      node.textContent = lang === "pt" ? PT[key] : EN[key] || PT[key];
    });
    const button = document.getElementById("lang");
    button.textContent = lang === "pt" ? "EN" : "PT";
    button.setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para português");
    render();
    try { localStorage.setItem("lang", lang); } catch (_) { /* navegação privada */ }
  }

  document.addEventListener("DOMContentLoaded", () => {
    let initial = "pt";
    try { initial = localStorage.getItem("lang") || (navigator.language.startsWith("pt") ? "pt" : "en"); } catch (_) { /* sem storage */ }
    applyLanguage(initial);
    document.getElementById("lang").addEventListener("click", () => applyLanguage(lang === "pt" ? "en" : "pt"));
  });
})();
