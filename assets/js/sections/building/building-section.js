const BUILDING_SECTION_HTML = `
  <section id="building" class="py-24">
    <div class="dynamic-header" data-title="Things I'm Currently Nerding Out About" data-subtitle="Current focus areas, projects, and skills I’m actively sharpening."></div>
    <div id="dynamic-building-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"></div>
  </section>
`;

function renderBuildingSection() {
  const target = document.getElementById('building-section');
  if (target) target.innerHTML = BUILDING_SECTION_HTML;
}