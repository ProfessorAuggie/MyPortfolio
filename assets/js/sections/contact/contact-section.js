const CONTACT_SECTION_HTML = `
  <section id="contact" class="py-24 pb-32 border-t border-slate-200 dark:border-slate-800">
    <div class="dynamic-header" data-title="Contact & Profiles" data-subtitle="The fastest ways to reach me or review my public profiles."></div>
    <div class="reveal bg-white dark:bg-darkcard rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700/50">
      <div class="absolute top-0 right-0 w-full h-full tech-grid opacity-30 dark:opacity-10 pointer-events-none"></div>
      <div class="absolute -right-20 -top-20 w-64 h-64 bg-brand-500 opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-50"></div>
      <div class="relative z-10 flex flex-col md:flex-row justify-between items-start gap-12">
        <div class="text-slate-900 dark:text-slate-100 md:w-5/12">
          <h2 class="text-3xl md:text-4xl font-bold mb-4 font-mono tracking-tight dark:text-white break-words whitespace-normal">&lt;Let's Connect /&gt;</h2>
          <p class="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed font-mono text-sm break-words">Open for discussions on system architecture, software roles, or new projects. Initiate a connection protocol below.</p>
          <div class="space-y-4 relative z-20">
            <div class="bg-slate-50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 text-center shadow-sm relative overflow-hidden">
              <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
              <div class="w-14 h-14 bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 border border-brand-200 dark:border-brand-800/50 shadow-sm">👋</div>
              <h4 class="text-xl font-bold text-slate-900 dark:text-white font-mono mb-2">Drop a Quick Hi!</h4>
              <p class="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">Whether you have a question, a project idea, or just want to connect, my inbox is open.</p>
              <div class="flex flex-col gap-3 relative"><button onclick="openModal('contactModal')" class="w-full bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 text-white font-mono font-medium text-sm py-3 rounded-lg transition-all hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2 group"><i class="fas fa-paper-plane group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i> Send "Hi" via Email</button><button onclick="copyEmailToClipboard()" class="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono font-medium text-sm py-3 rounded-lg transition-all hover:-translate-y-0.5 shadow-sm flex items-center justify-center gap-2 hover:border-brand-500 dark:hover:border-brand-500 transition-colors"><i class="fas fa-copy"></i> Copy Email Address</button><p id="copyStatus" class="text-[10px] font-mono text-brand-600 dark:text-brand-400 text-center opacity-0 transition-opacity duration-300 mt-2 absolute -bottom-5 w-full">Email copied to clipboard!</p></div>
            </div>
            <div class="flex items-center p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-sm mt-6"><i class="fas fa-location-dot text-brand-600 dark:text-brand-500 text-lg mr-4 ml-2 shrink-0"></i><p class="font-mono text-sm tracking-wide break-words">Etah, Uttar Pradesh, India <br/><span class="text-[10px] text-slate-500 break-words">[LAT: 27.5625, LONG: 78.6654]</span></p></div>
          </div>
        </div>
        <div class="w-full md:w-7/12 mt-12 md:mt-0">
          <div class="bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-sm">
            <p class="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              A compact view of the places I keep active online, from coding platforms to professional networks.
            </p>
            <div data-social-profiles class="grid grid-cols-1 sm:grid-cols-2 gap-4"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

function renderContactSection() {
  const target = document.getElementById('contact-section');
  if (target) target.innerHTML = CONTACT_SECTION_HTML;
}