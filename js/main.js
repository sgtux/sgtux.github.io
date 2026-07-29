(() => {
  "use strict";

  /* -----------------------------------------------------
     Icon set (minimalist, stroke-based)
  ----------------------------------------------------- */
  const icons = {
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    server:
      '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
    "graduation-cap":
      '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    briefcase:
      '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    users:
      '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    "shield-check":
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    rocket:
      '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    monitor:
      '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    database:
      '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    "book-open":
      '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    award:
      '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    target:
      '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  };

  const svgIcon = (name) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.code}</svg>`;

  const chevronSvg = `<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;

  /* -----------------------------------------------------
     Skills, education & certifications data
  ----------------------------------------------------- */
  const skillQuadrants = [
    {
      icon: "monitor",
      title: "Front-end",
      skills: ["JavaScript", "jQuery", "Bootstrap", "Angular 6/7/8", "Adobe Flex"],
    },
    {
      icon: "server",
      title: "Back-end",
      skills: [
        ".NET Core",
        "Web Forms",
        "Microsserviços",
        "Arquitetura Hexagonal",
        "Rabbit MQ",
        "SignalR",
        "BDD & SOLID",
        "Java 8",
        "Spring Boot",
        "JSP",
        "Python Flask",
      ],
    },
    {
      icon: "database",
      title: "Dados & Infra",
      skills: ["SQL Server", "Oracle", "MongoDB", "Redis", "Jenkins", "Graylog", "Linux (CentOS)"],
    },
    {
      icon: "shield",
      title: "Segurança",
      skills: ["OWASP ZAP", "OWASP Top 10", "Pentest", "AppSec", "Checkmarx", "AppConviso"],
    },
  ];

  const futureQuadrants = [
    {
      icon: "book-open",
      title: "Estudando Agora",
      skills: ["Arquitetura Limpa", "BDD", "Azure AI-901"],
      variant: "future",
    },
    {
      icon: "target",
      title: "No Radar",
      skills: ["Azure SC-500", "Event-Driven Architecture", "Pós-graduação em Software Architecture"],
      variant: "future",
    },
  ];

  const education = [
    {
      icon: "book-open",
      title: "Tecnólogo em Sistemas para Internet",
      place: "Graduação",
      date: "Março 2016 — Agosto de 2018",
    },
    {
      icon: "book-open",
      title: "Segurança Ofensiva e Inteligência Cibernética",
      place: "Pós-graduação",
      date: "Março 2019 — Julho 2020",
    },
  ];

  const certifications = [
    {
      icon: "award",
      title: "Pentest Profissional",
      place: "DeSec Security",
      date: "Novembro de 2020",
    },
    {
      icon: "award",
      title: "Certified AppSec Practitioner",
      place: "DevSecOps Group",
      date: "2023 — 2024",
    },
  ];

  /* -----------------------------------------------------
     Career data
  ----------------------------------------------------- */
  const milestones = [
    {
      date: "2015",
      title: "Portal de Administração de Clientes",
      icon: "code",
      items: ["Portal de administração de clientes", "Tecnologia Flex"],
    },
    {
      date: "Mar 2016 — Mai 2018",
      title: "Sistema de Leilões",
      icon: "server",
      items: [
        "Aplicação com muitos problemas de performance",
        "Front-end: JavaScript, jQuery e Bootstrap",
        "Back-end: Windows Web Forms",
        "Aplicação desktop: Windows Forms",
        "Banco de dados Oracle",
        "Redis",
        "Web Socket (SignalR)",
        "Primeiros contatos com BDD e SOLID",
        "Jenkins",
      ],
    },
    {
      date: "Mar 2016 — Ago 2018",
      title: "Tecnólogo em Sistemas para Internet",
      icon: "graduation-cap",
      items: ["Conclusão do Tecnólogo em Sistemas para Internet"],
    },
    {
      date: "Jun 2018 — Fev 2020",
      title: "Sistema Financeiro",
      icon: "briefcase",
      items: [
        ".NET Core",
        "App com Angular 6/7/8",
        "Site com Angular 6/7/8",
        "Banco de dados Oracle",
        "MongoDB",
        "Certificação Pentest Profissional — nov 2020 (DeSec Security)",
      ],
    },
    {
      date: "Mar 2019 — Jul 2020",
      title: "Pós-graduação em Segurança Ofensiva e Inteligência Cibernética",
      icon: "graduation-cap",
      items: ["Especialização em Segurança Ofensiva e Inteligência Cibernética"],
    },
    {
      date: "Mar 2020 — Dez 2021",
      title: "Microsserviços & Segurança",
      icon: "shield",
      items: [
        ".NET Core",
        "Microsserviços",
        "OWASP ZAP para testes de segurança",
        "Correções de segurança encontradas e reportadas",
        "Banco de dados SQL Server",
      ],
    },
    {
      date: "Jan 2022 — Jan 2023",
      title: "Treinamentos de Segurança",
      icon: "users",
      items: [
        "Treinamentos de segurança para times internos da empresa",
        "OWASP TOP 10 2021",
      ],
    },
    {
      date: "Fev 2023 — Ago 2024",
      title: "Mídia Digital & Tech Lead de Segurança",
      icon: "shield-check",
      items: [
        "Sistema de mídia digital e portal de notícias",
        "Tech lead de time de segurança",
        "Correções em aplicações web Python e Java",
        "Falhas reportadas via AppConviso e Checkmarx",
        "Banco de dados SQL Server",
        "Certified AppSec Practitioner (DevSecOps Group)",
        "Java 8, Spring Boot, JSP",
        "Linux (CentOS)",
        "Python Flask",
      ],
    },
    {
      date: "Set 2024 — Dez 2024",
      title: "Sistema Financeiro (Web Forms)",
      icon: "code",
      items: ["Web Forms", "Auxílio com segurança em aplicações"],
    },
    {
      date: "Jan 2025 — Presente",
      title: "Sistema Financeiro — Atual",
      icon: "rocket",
      items: [
        ".NET Core",
        "Rabbit MQ",
        "Graylog",
        "Microsserviços",
        "Arquitetura hexagonal",
        "Banco de dados SQL Server",
      ],
    },
  ];

  /* -----------------------------------------------------
     Render — skill quadrants
  ----------------------------------------------------- */
  const renderQuadrants = (containerId, entries) => {
    const container = document.getElementById(containerId);
    entries.forEach((q, index) => {
      const el = document.createElement("article");
      el.className = `quadrant reveal-item${q.variant === "future" ? " quadrant--future" : ""}`;
      el.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
      el.innerHTML = `
        <div class="quadrant-header">
          <span class="card-icon">${svgIcon(q.icon)}</span>
          <h3 class="quadrant-title">${q.title}</h3>
        </div>
        <div class="chip-list">
          ${q.skills.map((s) => `<span class="chip">${s}</span>`).join("")}
        </div>
      `;
      container.appendChild(el);
    });
  };

  renderQuadrants("quadrants", skillQuadrants);
  renderQuadrants("future-quadrants", futureQuadrants);

  /* -----------------------------------------------------
     Render — education & certifications (shared layout)
  ----------------------------------------------------- */
  const renderInfoCards = (containerId, entries) => {
    const container = document.getElementById(containerId);
    entries.forEach((entry, index) => {
      const el = document.createElement("article");
      el.className = "info-card reveal-item";
      el.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
      el.innerHTML = `
        <span class="card-icon">${svgIcon(entry.icon)}</span>
        <div class="info-card-text">
          <p class="info-card-title">${entry.title}</p>
          <p class="info-card-place">${entry.place}</p>
          <p class="info-card-date">${entry.date}</p>
        </div>
      `;
      container.appendChild(el);
    });
  };

  renderInfoCards("education", education);
  renderInfoCards("certifications", certifications);

  /* -----------------------------------------------------
     Render — timeline
  ----------------------------------------------------- */
  const timelineEl = document.getElementById("timeline");

  const trackLine = document.createElement("div");
  trackLine.className = "timeline-track-line";
  timelineEl.appendChild(trackLine);

  milestones.forEach((m, index) => {
    const item = document.createElement("article");
    item.className = "milestone";
    item.style.transitionDelay = `${Math.min(index * 60, 400)}ms`;

    item.innerHTML = `
      <div class="milestone-marker">
        <span class="date-label">${m.date}</span>
        <button class="dot-btn" aria-expanded="false" aria-label="${m.title}"></button>
      </div>
      <div class="card">
        <div class="card-header">
          <span class="card-icon">${svgIcon(m.icon)}</span>
          <div class="card-header-text">
            <p class="card-title">${m.title}</p>
            <p class="card-range">${m.date}</p>
          </div>
          ${chevronSvg}
        </div>
        <div class="card-body-wrapper">
          <div class="card-body-inner">
            <div class="card-body">
              <ul class="card-list">
                ${m.items.map((i) => `<li>${i}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;

    timelineEl.appendChild(item);

    const dot = item.querySelector(".dot-btn");
    const header = item.querySelector(".card-header");

    const toggle = () => {
      const willOpen = !item.classList.contains("active");

      document.querySelectorAll(".milestone.active").forEach((el) => {
        if (el !== item) {
          el.classList.remove("active");
          el.querySelector(".dot-btn").setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("active", willOpen);
      dot.setAttribute("aria-expanded", String(willOpen));

      if (willOpen) {
        item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    };

    dot.addEventListener("click", toggle);
    header.addEventListener("click", toggle);
  });

  /* -----------------------------------------------------
     Reveal on view (staggered fade/slide)
  ----------------------------------------------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".milestone, .reveal-item").forEach((el) => observer.observe(el));

  /* -----------------------------------------------------
     Scroll progress bar (page-level)
  ----------------------------------------------------- */
  const progressBar = document.getElementById("progressBar");

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(pct, 100)}%`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* Open the first milestone by default for a nicer initial state */
  const first = document.querySelector(".milestone");
  if (first) {
    requestAnimationFrame(() => {
      first.classList.add("in-view");
    });
  }
})();
