const PROJECT_MODAL_HTML = `
  <div id="projectModal" class="fixed inset-0 z-[10004] hidden bg-slate-900/80 backdrop-blur-sm transition-opacity duration-300 opacity-0 flex items-center justify-center p-4 sm:p-8" aria-modal="true" role="dialog">
    <div class="modal-content w-full max-w-2xl base-card flex flex-col scale-95 transition-transform duration-300" id="projectContent" onclick="event.stopPropagation()">
      <div class="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
        <h3 id="projectModalTitle" class="text-lg font-bold font-mono text-brand-600 dark:text-brand-400 flex items-center gap-2"><i class="fas fa-folder-open"></i> Project</h3>
        <button onclick="closeModal('projectModal')" class="text-slate-500 hover:text-brand-600 dark:hover:text-brand-500 text-xl focus:outline-none transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" aria-label="Close Project Modal"><i class="fas fa-times"></i></button>
      </div>
      <div class="p-6">
        <ul id="projectModalPoints" class="text-sm text-slate-700 dark:text-slate-300 mb-4 list-disc pl-5"></ul>
        <div id="projectModalTags" class="flex flex-wrap gap-2 mb-4"></div>
        <div id="projectModalLinks" class="flex gap-3"></div>
      </div>
    </div>
  </div>
`;

function renderProjectModal() {
  const target = document.getElementById('project-modal');
  if (target) target.innerHTML = PROJECT_MODAL_HTML;
}