const PROJECTS_SECTION_HTML = `
  <section id="projects" class="py-24">
    <div class="dynamic-header" data-title="Featured Projects" data-subtitle="Selected work with clear outcomes, stack details, and source links."></div>
    <div class="grid md:grid-cols-1 max-w-4xl mx-auto gap-8" id="dynamic-projects-container"></div>
  </section>
`;

function renderProjectsSection() {
  const target = document.getElementById('projects-section');
  if (target) target.innerHTML = PROJECTS_SECTION_HTML;
}