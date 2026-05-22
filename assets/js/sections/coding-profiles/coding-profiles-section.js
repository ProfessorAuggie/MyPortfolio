const CODING_PROFILES_SECTION_HTML = `
  <section id="coding-profiles" class="py-24 border-t border-slate-200 dark:border-slate-800">
    <div class="dynamic-header" data-title="Coding Profiles" data-subtitle="A quick way to explore my public profiles and competitive coding presence."></div>
    <div class="max-w-7xl mx-auto">
      <div class="reveal base-card p-8 md:p-10 glow-hover relative overflow-hidden mb-8">
        <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500"></div>
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div class="max-w-3xl">
            <h3 class="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white font-mono mb-3">Public Profiles</h3>
            <p class="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl">Find my coding and social profiles here. I keep these updated so visitors can review activity, connect, or verify work across platforms.</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-4 py-3 min-w-[120px]"><p class="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Profiles</p><p class="text-xl font-bold text-slate-900 dark:text-white">8+</p></div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-4 py-3 min-w-[120px]"><p class="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Platforms</p><p class="text-xl font-bold text-slate-900 dark:text-white">6+</p></div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-4 py-3 min-w-[120px]"><p class="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Open Source</p><p class="text-xl font-bold text-slate-900 dark:text-white">GitHub</p></div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-4 py-3 min-w-[120px]"><p class="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Focus</p><p class="text-xl font-bold text-slate-900 dark:text-white">DSA</p></div>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-8">
          <a href="https://github.com/ProfessorAuggie" target="_blank" rel="noopener noreferrer" class="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 p-4 transition-all hover:-translate-y-1 hover:border-slate-400 dark:hover:border-slate-500 shadow-sm"><div class="flex items-center justify-between gap-4 mb-4"><div class="w-11 h-11 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center"><i class="fab fa-github text-xl"></i></div><span class="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300">Open Source</span></div><p class="font-mono font-bold text-slate-900 dark:text-white mb-1">GitHub</p><p class="text-sm text-slate-600 dark:text-slate-400 break-words">Code, projects, and contribution history.</p></a>
          <a href="https://leetcode.com/professorauggie/" target="_blank" rel="noopener noreferrer" class="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 p-4 transition-all hover:-translate-y-1 hover:border-[#ffa116]/50 shadow-sm"><div class="flex items-center justify-between gap-4 mb-4"><div class="w-11 h-11 rounded-xl bg-[#ffa116]/10 text-[#ffa116] flex items-center justify-center border border-[#ffa116]/20"><i class="fas fa-code text-lg"></i></div><span class="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full bg-[#ffa116]/10 text-[#ffa116]">DSA</span></div><p class="font-mono font-bold text-slate-900 dark:text-white mb-1">LeetCode</p><p class="text-sm text-slate-600 dark:text-slate-400 break-words">Problem-solving streaks and practice.</p></a>
          <a href="https://codeforces.com/profile/profauggie" target="_blank" rel="noopener noreferrer" class="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 p-4 transition-all hover:-translate-y-1 hover:border-[#1f8acb]/50 shadow-sm"><div class="flex items-center justify-between gap-4 mb-4"><div class="w-11 h-11 rounded-xl bg-[#1f8acb]/10 text-[#1f8acb] flex items-center justify-center border border-[#1f8acb]/20"><i class="fas fa-chart-bar text-lg"></i></div><span class="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full bg-[#1f8acb]/10 text-[#1f8acb]">Contest</span></div><p class="font-mono font-bold text-slate-900 dark:text-white mb-1">Codeforces</p><p class="text-sm text-slate-600 dark:text-slate-400 break-words">Competitive programming activity.</p></a>
          <a href="https://auth.geeksforgeeks.org/user/professorauggie/" target="_blank" rel="noopener noreferrer" class="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 p-4 transition-all hover:-translate-y-1 hover:border-[#2f8D46]/50 shadow-sm"><div class="flex items-center justify-between gap-4 mb-4"><div class="w-11 h-11 rounded-xl bg-[#2f8D46]/10 text-[#2f8D46] flex items-center justify-center border border-[#2f8D46]/20"><i class="fas fa-laptop-code text-lg"></i></div><span class="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full bg-[#2f8D46]/10 text-[#2f8D46]">Writing</span></div><p class="font-mono font-bold text-slate-900 dark:text-white mb-1">GeeksforGeeks</p><p class="text-sm text-slate-600 dark:text-slate-400 break-words">Articles, writing, and profile stats.</p></a>
        </div>
        <div class="grid md:grid-cols-1 lg:grid-cols-1 gap-8">
          <div class="reveal base-card p-8 glow-hover relative overflow-hidden">
            <div class="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
            <h3 class="text-xl font-bold mb-3 text-slate-900 dark:text-white font-mono">Why It Matters</h3>
            <div data-social-profiles class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

function renderCodingProfilesSection() {
  const target = document.getElementById('coding-profiles-section');
  if (target) target.innerHTML = CODING_PROFILES_SECTION_HTML;
}