const EXPERIENCE_SECTION_HTML = `
  <section id="experience" class="py-24">
    <div class="dynamic-header" data-title="Experience & Leadership" data-subtitle="Roles, responsibilities, and the impact behind each one."></div>
    <div class="reveal mb-10 mt-8 text-left md:text-center"><h3 class="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 font-mono inline-flex items-center justify-start md:justify-center flex-wrap gap-2 border-b-2 border-brand-500 pb-2 break-words whitespace-normal"><i class="fas fa-briefcase text-brand-500 shrink-0"></i> <span>Internships & Experience</span></h3></div>
    <div class="relative max-w-4xl mx-auto mt-10"><div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 transform md:-translate-x-1/2 hidden md:block lg:block"></div><div id="dynamic-internships-container"></div></div>
    <div class="reveal mb-10 mt-24 text-left md:text-center"><h3 class="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 font-mono inline-flex items-center justify-start md:justify-center flex-wrap gap-2 border-b-2 border-purple-500 pb-2 break-words whitespace-normal"><i class="fas fa-users text-purple-500 shrink-0"></i> <span>Leadership Roles</span></h3></div>
    <div class="relative max-w-4xl mx-auto mt-10"><div class="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 transform md:-translate-x-1/2 hidden md:block lg:block"></div><div id="dynamic-leadership-container"></div></div>
  </section>
`;

function renderExperienceSection() {
  const target = document.getElementById('experience-section');
  if (target) target.innerHTML = EXPERIENCE_SECTION_HTML;
}