const HOME_SECTION_HTML = `
  <section id="home" class="min-h-screen flex flex-col justify-center pt-24 pb-12">
    <div class="reveal flex flex-col md:flex-row items-center gap-10 md:gap-16">
      <div class="relative flex-shrink-0 group hero-avatar-wrapper order-first md:order-last mt-10 md:mt-0">
        <div class="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-500 rounded-full blur opacity-40 group-hover:opacity-70 transition duration-1000 animate-pulse-slow"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-brand-500 to-purple-500 rounded-full animate-spin-slow opacity-20"></div>
        <div class="relative w-44 h-44 md:w-60 md:h-60 rounded-full border border-white dark:border-darkbg overflow-hidden shadow-2xl z-10 bg-slate-200 dark:bg-slate-800 p-1 hero-avatar">
          <picture>
            <source type="image/webp" srcset="assets/images/Vaibhav-320.webp 320w, assets/images/Vaibhav-640.webp 640w, assets/images/Vaibhav-1280.webp 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px">
            <source type="image/jpeg" srcset="assets/images/Vaibhav-320.jpg 320w, assets/images/Vaibhav-640.jpg 640w, assets/images/Vaibhav-1280.jpg 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px">
            <img src="assets/images/Vaibhav.jpeg" alt="Vaibhav Kushwaha" width="800" height="800" loading="eager" decoding="async" fetchpriority="high" class="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500" onerror="this.src='https://ui-avatars.com/api/?name=Vaibhav+Kushwaha&background=6366f1&color=fff&size=256'">
          </picture>
        </div>
      </div>

      <div class="max-w-3xl flex-grow text-center md:text-left">
        <p class="text-brand-600 dark:text-brand-400 font-mono text-sm mb-3 tracking-wider uppercase flex items-center justify-center md:justify-start gap-2">
          <i class="fas fa-circle-notch text-brand-600 dark:text-brand-400 animate-spin shrink-0" aria-hidden="true"></i> <span id="loadingMsg" class="break-words" aria-live="polite">Initializing Environment...</span>
        </p>
        <h1 class="text-4xl md:text-6xl font-bold leading-tight mb-4 tracking-tight text-slate-900 dark:text-white break-words">
          I design and build <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400">scalable distributed systems</span>
          <span class="block">and efficient algorithms</span>
        </h1>
        <h2 class="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 mb-2 h-8 font-mono flex items-center justify-center md:justify-start" aria-live="polite">
          <span class="mr-2 text-brand-600 dark:text-brand-500 shrink-0">></span> <span id="typing" class="text-brand-600 dark:text-brand-500 font-semibold cursor break-words"></span>
        </h2>
        <p id="devQuote" class="text-xs text-brand-500 dark:text-brand-400 font-mono italic mb-6 h-4 flex justify-center md:justify-start"></p>
        <div class="mb-10 max-w-2xl mx-auto md:mx-0 bg-gradient-to-br from-white/80 to-white/60 dark:from-slate-800/50 dark:to-slate-900/30 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4 md:p-5 backdrop-blur-sm shadow-sm">
          <div class="grid grid-cols-2 sm:grid-cols-2 gap-3">
            <div class="rounded-xl border border-emerald-200 dark:border-emerald-800/40 bg-emerald-50/60 dark:bg-emerald-900/20 p-3 hover:shadow-md transition-shadow">
              <p class="text-[10px] uppercase tracking-wider font-mono text-emerald-600 dark:text-emerald-400 mb-1 font-bold">Solved</p>
              <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 break-words">1000+ Problems</p>
            </div>
            <div class="rounded-xl border border-orange-200 dark:border-orange-800/40 bg-orange-50/60 dark:bg-orange-900/20 p-3 hover:shadow-md transition-shadow">
              <p class="text-[10px] uppercase tracking-wider font-mono text-orange-600 dark:text-orange-400 mb-1 font-bold">Impact</p>
              <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 break-words">100K+ Readers</p>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-3 justify-center md:justify-start hero-actions">
          <a href="#/projects" class="px-6 py-3 cta-primary bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 text-white text-sm font-medium rounded-lg shadow-md transition-all hover:-translate-y-0.5 flex items-center gap-2 font-mono" aria-label="View Projects">
            View Projects <i class="fas fa-th-large shrink-0" aria-hidden="true"></i>
          </a>
          <a href="https://github.com/ProfessorAuggie" target="_blank" rel="noopener noreferrer" class="px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-600 dark:hover:border-brand-500 text-sm font-medium rounded-lg transition-all hover:-translate-y-0.5 hover:text-brand-600 dark:hover:text-brand-500 flex items-center gap-2 bg-white/50 dark:bg-slate-800/30 backdrop-blur-sm font-mono" aria-label="GitHub Profile">
            <i class="fab fa-github text-base shrink-0" aria-hidden="true"></i> GitHub Profile
          </a>
          <button onclick="openModal('resumeModal')" aria-label="View Resume" class="px-6 py-3 bg-white dark:bg-slate-800 border border-brand-500 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-slate-700 text-sm font-medium rounded-lg transition-all hover:-translate-y-0.5 flex items-center gap-2 font-mono cursor-pointer shadow-sm">
            <i class="fas fa-eye shrink-0" aria-hidden="true"></i> View Resume
          </button>
          <a href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC" aria-label="Download Resume" class="px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-600 dark:hover:border-brand-500 text-sm font-medium rounded-lg transition-all hover:-translate-y-0.5 flex items-center gap-2 bg-white/50 dark:bg-slate-800/30 backdrop-blur-sm font-mono">
            <i class="fas fa-download text-base shrink-0" aria-hidden="true"></i> Download Resume
          </a>
          <button onclick="handleTalkTechClick(this)" class="px-6 py-3 border border-amber-700/50 text-amber-700 dark:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 text-sm font-medium rounded-lg transition-transform hover:-translate-y-0.5 flex items-center gap-2 backdrop-blur-sm font-mono shadow-sm" aria-label="Let's Talk Tech">
            <i class="fas fa-comments shrink-0" aria-hidden="true"></i> Let's Talk Tech
          </button>
        </div>
        <div class="mt-4 flex flex-wrap gap-2 justify-center md:justify-start hero-sections" aria-label="Sections">
          <a href="#/about" class="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition" aria-label="About">About</a>
          <a href="#/experience" class="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition" aria-label="Experience">Experience</a>
          <a href="#/projects" class="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition" aria-label="Projects">Projects</a>
          <a href="#/contact" class="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition" aria-label="Contact">Contact</a>
        </div>
        <p class="mt-6 text-[11px] text-slate-500 dark:text-slate-500 font-mono text-center md:text-left">
          /* Good code is like a good joke - it needs no explanation. */
        </p>
        <div class="mt-8 max-w-lg w-full bg-slate-900 rounded-lg p-3 shadow-inner border border-slate-700 hidden md:block mx-auto md:mx-0 text-left" aria-hidden="true">
          <div class="flex items-center gap-2 mb-2 border-b border-slate-700 pb-2">
            <div class="w-2.5 h-2.5 rounded-full bg-red-500"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-green-500"></div>
            <span class="text-[10px] text-slate-500 font-mono ml-2">guest@portfolio:~</span>
          </div>
          <div class="flex items-center text-sm font-mono">
            <span class="text-green-400 mr-2">$</span>
            <input type="text" id="miniTerminal" class="bg-transparent text-slate-200 outline-none w-full placeholder-slate-600 border-none focus:ring-0" placeholder="Type 'help'..." autocomplete="off" aria-label="Terminal Input">
          </div>
          <div id="terminalOutput" class="text-xs font-mono text-brand-400 mt-2 max-h-[160px] overflow-y-auto whitespace-pre-wrap empty:hidden" aria-live="polite"></div>
        </div>
      </div>
    </div>
  </section>
`;

function renderHomeSection() {
  const target = document.getElementById('home-section');
  if (target) target.innerHTML = HOME_SECTION_HTML;
}