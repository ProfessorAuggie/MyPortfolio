const RESUME_MODAL_HTML = `
  <div id="resumeModal" class="fixed inset-0 z-[100] hidden bg-slate-900/80 backdrop-blur-sm transition-opacity duration-300 opacity-0 flex items-center justify-center p-4 sm:p-8" aria-modal="true" role="dialog" aria-labelledby="resumeTitle">
    <div class="w-full max-w-5xl bg-white dark:bg-darkcard rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col scale-95 transition-transform duration-300" id="resumeContent" onclick="event.stopPropagation()" style="height: 85vh;">
      <div class="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 shrink-0">
        <h3 id="resumeTitle" class="text-xl font-bold font-mono text-slate-800 dark:text-slate-100 flex items-center gap-2"><i class="fas fa-file-alt text-brand-500" aria-hidden="true"></i> Resume</h3>
        <div class="flex items-center gap-4">
          <a href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC" class="text-slate-500 hover:text-brand-600 dark:hover:text-brand-500 text-xl focus:outline-none transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" title="Download Resume" aria-label="Download Resume">
            <i class="fas fa-download"></i>
          </a>
          <button onclick="closeModal('resumeModal')" class="text-slate-500 hover:text-brand-600 dark:hover:text-brand-500 text-2xl focus:outline-none transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-700" aria-label="Close Modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
      <div class="flex-1 w-full bg-slate-100 dark:bg-slate-900 relative" style="min-height: 50vh;">
        <iframe src="https://drive.google.com/file/d/1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC/preview" class="absolute inset-0 w-full h-full border-none" allow="autoplay" title="Resume Preview"></iframe>
      </div>
    </div>
  </div>
`;

function renderResumeModal() {
  const target = document.getElementById('resume-modal');
  if (target) target.innerHTML = RESUME_MODAL_HTML;
}