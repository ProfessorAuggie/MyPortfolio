(function () {
  const data = window.LEGACY_PORTFOLIO_DATA || {};

  const htmlEl = document.documentElement;
  const themeBtns = document.querySelectorAll(".theme-toggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const typingEl = document.getElementById("typing");
  const yearEl = document.getElementById("year");
  const progressBar = document.getElementById("progressBar");

  const roles = [
    "Backend Developer",
    "Java & DSA Specialist",
    "System Design Enthusiast",
    "Competitive Programmer",
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isRecruiterMode = false;

  function setTheme(theme) {
    if (theme === "dark") {
      htmlEl.classList.add("dark");
      htmlEl.classList.remove("light");
      window.localStorage.setItem("theme", "dark");
    } else {
      htmlEl.classList.remove("dark");
      htmlEl.classList.add("light");
      window.localStorage.setItem("theme", "light");
    }
  }

  function initTheme() {
    const stored = window.localStorage.getItem("theme");
    if (stored) {
      setTheme(stored);
      return;
    }
    const prefersDark =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }

  function toggleTheme() {
    const next = htmlEl.classList.contains("dark") ? "light" : "dark";
    setTheme(next);
  }

  function type() {
    if (!typingEl) return;
    const current = roles[roleIndex];

    if (isDeleting) {
      typingEl.textContent = current.substring(0, charIndex - 1);
      charIndex -= 1;
    } else {
      typingEl.textContent = current.substring(0, charIndex + 1);
      charIndex += 1;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length) {
      speed = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 450;
    }

    window.setTimeout(type, speed);
  }

  function renderSkills() {
    const root = document.getElementById("dynamic-skills-container");
    if (!root || !Array.isArray(data.skills)) return;

    root.innerHTML = data.skills
      .map((skill) => {
        const items = skill.items
          .map(
            (item) =>
              '<span class="px-3 py-1.5 rounded text-xs font-mono border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">' +
              item +
              "</span>"
          )
          .join("");

        return (
          '<div class="space-y-3">' +
          '<h4 class="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">' +
          '<i class="' +
          skill.icon +
          '"></i> ' +
          skill.title +
          "</h4>" +
          '<div class="flex flex-wrap gap-2">' +
          items +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderExperience(containerId, list) {
    const root = document.getElementById(containerId);
    if (!root || !Array.isArray(list)) return;

    root.innerHTML = list
      .map((item) => {
        const points = item.points
          .map((point) => '<li class="break-words">' + point + "</li>")
          .join("");
        const tags = (item.tags || [])
          .map(
            (tag) =>
              '<span class="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-[10px] font-mono">' +
              tag +
              "</span>"
          )
          .join("");

        return (
          '<article class="base-card p-6 mb-6 reveal">' +
          '<h4 class="text-lg font-bold text-slate-900 dark:text-white">' +
          item.title +
          "</h4>" +
          '<p class="text-sm font-mono text-brand-600 dark:text-brand-400">' +
          item.company +
          "</p>" +
          '<p class="text-xs text-slate-500 mt-1">' +
          item.date +
          " | " +
          item.location +
          "</p>" +
          '<ul class="list-disc pl-5 mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">' +
          points +
          "</ul>" +
          '<div class="flex flex-wrap gap-2 mt-4">' +
          tags +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderProjects() {
    const root = document.getElementById("dynamic-projects-container");
    if (!root || !Array.isArray(data.projects)) return;

    root.innerHTML = data.projects
      .map((project) => {
        const points = project.points
          .map((point) => '<li class="break-words">' + point + "</li>")
          .join("");
        const tags = project.tags
          .map(
            (tag) =>
              '<span class="px-3 py-1 rounded text-xs font-mono border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">' +
              tag +
              "</span>"
          )
          .join("");

        return (
          '<article class="base-card p-8 reveal">' +
          '<div class="flex items-center gap-3 mb-4">' +
          '<i class="' +
          project.icon +
          ' text-brand-500"></i>' +
          '<h3 class="text-xl font-bold text-slate-900 dark:text-white">' +
          project.title +
          "</h3>" +
          "</div>" +
          '<ul class="list-disc pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">' +
          points +
          "</ul>" +
          '<div class="flex flex-wrap gap-2 mt-5">' +
          tags +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSocial() {
    const root = document.getElementById("dynamic-social-profiles");
    if (!root || !Array.isArray(data.social)) return;

    root.innerHTML = data.social
      .map((item) => {
        return (
          '<a href="' +
          item.link +
          '" target="_blank" rel="noopener noreferrer" class="profile-chip">' +
          '<i class="' +
          item.icon +
          ' text-lg"></i>' +
          '<div class="min-w-0">' +
          '<p class="text-[10px] uppercase tracking-wider font-mono text-slate-500">' +
          item.name +
          "</p>" +
          '<p class="font-mono text-sm text-slate-700 dark:text-slate-200 truncate">' +
          item.handle +
          "</p>" +
          "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  function updateProgressBar() {
    if (!progressBar) return;
    const top = window.scrollY;
    const height = document.body.scrollHeight - window.innerHeight;
    const percent = height > 0 ? (top / height) * 100 : 0;
    progressBar.style.width = percent + "%";
  }

  function toggleRecruiterMode() {
    isRecruiterMode = !isRecruiterMode;
    document.body.classList.toggle("recruiter-mode", isRecruiterMode);
    const recruiterToggleBtn = document.getElementById("recruiterToggleBtn");
    if (recruiterToggleBtn) {
      recruiterToggleBtn.textContent = isRecruiterMode ? "Recruiter Mode: On" : "Recruiter Mode";
    }
  }

  window.toggleRecruiterMode = toggleRecruiterMode;

  function initNav() {
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });
    }

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileMenu) mobileMenu.classList.add("hidden");
      });
    });

    themeBtns.forEach((btn) => btn.addEventListener("click", toggleTheme));
  }

  function init() {
    initTheme();
    initNav();
    renderSkills();
    renderExperience("dynamic-internships-container", data.internships || []);
    renderExperience("dynamic-leadership-container", data.leadership || []);
    renderProjects();
    renderSocial();
    revealOnScroll();
    updateProgressBar();

    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    window.addEventListener("scroll", updateProgressBar, { passive: true });
    window.setTimeout(type, 900);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
