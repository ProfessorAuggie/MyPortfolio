(function () {
  const data = window.PORTFOLIO_DATA;

  const statsRoot = document.getElementById("stats");
  const projectsRoot = document.getElementById("projects-grid");
  const timelineRoot = document.getElementById("timeline");

  if (statsRoot) {
    statsRoot.innerHTML = data.stats
      .map(
        (item) =>
          '<article class="stat">' +
          "<h3>" +
          item.value +
          "</h3>" +
          "<p>" +
          item.label +
          "</p>" +
          "</article>"
      )
      .join("");
  }

  if (projectsRoot) {
    projectsRoot.innerHTML = data.projects
      .map((project) => {
        const tags = project.tags.map((tag) => '<span class="tag">' + tag + "</span>").join("");

        return (
          '<article class="card">' +
          "<h3>" +
          project.title +
          "</h3>" +
          "<p>" +
          project.description +
          "</p>" +
          tags +
          "</article>"
        );
      })
      .join("");
  }

  if (timelineRoot) {
    timelineRoot.innerHTML = data.experience
      .map(
        (item) =>
          '<article class="timeline-item">' +
          "<h3>" +
          item.role +
          " · " +
          item.org +
          "</h3>" +
          "<p>" +
          item.period +
          "</p>" +
          "<p>" +
          item.summary +
          "</p>" +
          "</article>"
      )
      .join("");
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
})();
