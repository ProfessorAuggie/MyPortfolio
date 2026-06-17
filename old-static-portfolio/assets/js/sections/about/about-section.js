const ABOUT_SECTION_HTML = `
  <section id="about" class="py-24">
    <div class="dynamic-header" data-title="About Me" data-subtitle="Quick background, strengths, and the kind of work I like to build."></div>
    <div class="reveal mb-12 max-w-3xl">
      <div class="about-content">
        <p class="about-text text-slate-600 dark:text-slate-400 text-base md:text-lg mb-4">Hi! I am Vaibhav Kushwaha. I speak code and my blood group is C++. I fell in love with computers when I first pressed a key on the keyboard in 2006. Since then, I have been on a mission to turn caffeine into software. I have worked on multiple Computer Science projects and applications involving C++, C# and Java. I am deeply interested in Artificial Intelligence, Quantum Computing, and one day building my own version of JARVIS—hopefully with fewer bugs than Tony Stark had.</p>
        <p class="about-text text-slate-600 dark:text-slate-400 text-base md:text-lg mb-4">I had completed my college and now want to apply my knowledge to real-world projects and innovations. I have a dream where one day disabled or illiterate people in my neighborhood will be able to use computers using only their voice and simple random commands. Why my neighborhood first? Because changing the world sounds great, but every big revolution starts with fixing a small problem close to home.</p>
        <p class="about-text text-slate-600 dark:text-slate-400 text-base md:text-lg mb-4">I am looking forward to exploring the world of Computer Science and creating miracles through technology. Whether it's AI, Quantum Computing, scalable systems, or futuristic assistants, I love solving problems that make people say, "Wait, that's actually possible?"</p>
        <p class="about-text text-slate-600 dark:text-slate-400 text-base md:text-lg mb-4">I know many people share an interest in Artificial Intelligence and emerging technologies, and I can’t wait to collaborate, learn, build, and occasionally argue about tabs versus spaces.</p>
        <p class="about-text text-slate-600 dark:text-slate-400 text-base md:text-lg">Thank you for giving your precious time to read this. Have a nice day! 🚀</p>
      </div>
      <div class="bg-slate-900 rounded-xl p-5 font-mono text-sm text-slate-300 shadow-xl border border-slate-700 md:w-5/6">
        <div class="flex items-center gap-2 mb-4 border-b border-slate-700/80 pb-3">
          <div class="w-3 h-3 rounded-full bg-red-500"></div>
          <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div class="w-3 h-3 rounded-full bg-green-500"></div>
          <span class="text-[10px] text-slate-500 ml-2 tracking-wider">focus.log</span>
        </div>
        <div class="space-y-3 mt-2">
          <p><span class="text-brand-400 font-bold">> focus</span><br><span class="text-slate-200 mt-1 inline-block">Distributed systems, clean interfaces, and practical engineering.</span></p>
          <p><span class="text-brand-400 font-bold">> now</span><br><span class="text-slate-200 mt-1 inline-block">Building useful products and simplifying complex problems.</span></p>
        </div>
      </div>
    </div>
    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <div class="lg:col-span-5 flex flex-col gap-8">
        <div class="reveal base-card p-8 relative overflow-hidden">
          <div class="absolute top-0 left-0 w-1 h-full bg-brand-500"></div>
          <div class="w-10 h-10 bg-brand-50 dark:bg-brand-900/20 rounded-lg flex items-center justify-center mb-6 border border-brand-100 dark:border-brand-800/50">
            <i class="fas fa-graduation-cap text-lg text-brand-600 dark:text-brand-500"></i>
          </div>
          <h3 class="text-xl font-bold mb-5 text-slate-900 dark:text-white font-mono">Education</h3>
          <div class="border-l-2 border-brand-200 dark:border-brand-800 pl-4 ml-1.5 relative mb-6">
            <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-darkcard border-2 border-brand-500"></div>
            <h4 class="text-base font-semibold text-slate-800 dark:text-slate-100 leading-tight">B.E. Computer Science & Engineering</h4>
            <p class="text-brand-600 dark:text-brand-400 font-medium mt-1 mb-2 text-sm">Chandigarh University, Mohali</p>
            <div class="flex justify-between items-center"><p class="text-slate-600 dark:text-slate-400 text-xs font-mono">Aug 2022 — Present</p></div>
          </div>
          <div class="border-l-2 border-slate-300 dark:border-slate-600 pl-4 ml-1.5 relative">
            <div class="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-darkcard border-2 border-slate-300 dark:border-slate-600"></div>
            <h4 class="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight">High School (CISCE)</h4>
            <p class="text-slate-600 dark:text-slate-400 font-medium mt-1 mb-2 text-xs">B.P.S. Public School, Etah</p>
            <div class="space-y-1.5">
              <p class="text-slate-500 dark:text-slate-500 text-xs font-mono flex items-center justify-between"><span>Class XII</span> <span>Apr 2019 — Jul 2020</span></p>
              <p class="text-slate-500 dark:text-slate-500 text-xs font-mono flex items-center justify-between"><span>Class X</span> <span>Apr 2017 — May 2018</span></p>
            </div>
          </div>
        </div>
        <div class="reveal base-card p-8 glow-hover relative overflow-hidden" style="transition-delay: 100ms;">
          <div class="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
          <div class="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-xl flex items-center justify-center mb-6 border border-purple-200 dark:border-purple-800">
            <i class="fas fa-trophy text-2xl text-purple-600 dark:text-purple-400"></i>
          </div>
          <h3 class="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Achievements</h3>
          <ul class="space-y-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            <li class="flex items-start gap-3"><i class="fas fa-chevron-right text-brand-500 mt-1 text-[10px] shrink-0"></i><span class="break-words">Solved <strong>1000+ Data Structures and Algorithms</strong> problems across competitive programming platforms.</span></li>
            <li class="flex items-start gap-3"><i class="fas fa-chevron-right text-brand-500 mt-1 text-[10px] shrink-0"></i><span class="break-words">Organized <strong>10+ coding contests</strong> impacting <strong>1000+ students</strong> as a tech event organizer.</span></li>
            <li class="flex items-start gap-3"><i class="fas fa-chevron-right text-brand-500 mt-1 text-[10px] shrink-0"></i><span class="break-words">Led a <strong>4000+ member</strong> technical community as Secretary of C Square Club.</span></li>
            <li class="flex items-start gap-3"><i class="fas fa-chevron-right text-brand-500 mt-1 text-[10px] shrink-0"></i><span class="break-words">Actively building a strong <strong>coding culture and community</strong> among peers.</span></li>
          </ul>
        </div>
        <div class="reveal base-card p-8 glow-hover relative overflow-hidden" style="transition-delay: 150ms;">
          <div class="absolute top-0 left-0 w-1 h-full bg-pink-500"></div>
          <div class="w-10 h-10 bg-pink-50 dark:bg-pink-900/20 rounded-lg flex items-center justify-center mb-6 border border-pink-100 dark:border-pink-800/50">
            <i class="fas fa-gamepad text-lg text-pink-600 dark:text-pink-400"></i>
          </div>
          <h3 class="text-xl font-bold mb-5 text-slate-900 dark:text-white font-mono">Hobbies & Interests</h3>
          <div class="grid grid-cols-2 gap-4 text-slate-600 dark:text-slate-300 text-sm font-medium">
            <div class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"><i class="fas fa-chess-knight text-brand-500 text-base w-5 text-center shrink-0"></i><span class="break-words">Chess</span></div>
            <div class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"><i class="fas fa-plane-departure text-purple-600 dark:text-purple-400 text-base w-5 text-center shrink-0"></i><span class="break-words">Traveling</span></div>
            <div class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"><i class="fas fa-headset text-pink-600 dark:text-pink-400 text-lg w-5 text-center shrink-0"></i><span class="break-words">Video Games</span></div>
            <div class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"><i class="fas fa-person-snowboarding text-blue-500 text-base w-5 text-center shrink-0"></i><span class="break-words">Adventure</span></div>
          </div>
        </div>
      </div>
      <div class="lg:col-span-7 h-max relative">
        <div class="reveal base-card p-8 glow-hover mb-8 relative overflow-hidden" style="transition-delay: 150ms;">
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-red-500"></div>
          <h3 class="text-xl font-bold mb-6 font-mono border-b border-slate-100 dark:border-slate-700/50 pb-4 text-slate-900 dark:text-white flex items-center gap-2"><i class="fas fa-route text-orange-500"></i> DSA Journey</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-center">
            <div class="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700"><p class="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold mb-1">Total</p><p class="text-xl font-bold text-slate-800 dark:text-slate-200 font-mono count-up" data-target="1045">0</p></div>
            <div class="bg-emerald-50 dark:bg-emerald-900/10 p-3 rounded-lg border border-emerald-200 dark:border-emerald-800/30 text-emerald-700 dark:text-emerald-400"><p class="text-[10px] uppercase tracking-wider font-mono font-bold mb-1">Easy</p><p class="text-xl font-bold font-mono count-up" data-target="350">0</p></div>
            <div class="bg-amber-50 dark:bg-amber-900/10 p-3 rounded-lg border border-amber-200 dark:border-amber-800/30 text-amber-700 dark:text-amber-400"><p class="text-[10px] uppercase tracking-wider font-mono font-bold mb-1">Medium</p><p class="text-xl font-bold font-mono count-up" data-target="500">0</p></div>
            <div class="bg-red-50 dark:bg-red-900/10 p-3 rounded-lg border border-red-200 dark:border-red-800/30 text-red-700 dark:text-red-400"><p class="text-[10px] uppercase tracking-wider font-mono font-bold mb-1">Hard</p><p class="text-xl font-bold font-mono count-up" data-target="195">0</p></div>
          </div>
          <div class="mb-4">
            <div class="flex justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5"><span>Easy (33%)</span><span>Medium (48%)</span><span>Hard (19%)</span></div>
            <div class="w-full h-2 flex rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700"><div class="bg-emerald-500 h-full" style="width: 33%"></div><div class="bg-amber-500 h-full" style="width: 48%"></div><div class="bg-red-500 h-full" style="width: 19%"></div></div>
          </div>
          <div class="flex flex-wrap gap-2 mt-4"><span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-mono rounded border border-slate-200 dark:border-slate-700">Graphs</span><span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-mono rounded border border-slate-200 dark:border-slate-700">Dynamic Programming</span><span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-mono rounded border border-slate-200 dark:border-slate-700">Trees</span><span class="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-400 font-mono rounded border border-slate-200 dark:border-slate-700">Sliding Window</span></div>
        </div>
        <div class="reveal base-card p-8 glow-hover relative overflow-hidden" style="transition-delay: 200ms;">
          <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-purple-500"></div>
          <h3 class="text-xl font-bold mb-6 font-mono border-b border-slate-100 dark:border-slate-700/50 pb-4 text-slate-900 dark:text-white flex items-center gap-2"><i class="fas fa-microchip text-slate-500"></i> Technical Architecture</h3>
          <div id="dynamic-skills-container" class="space-y-8"></div>
        </div>
      </div>
    </div>
  </section>
`;

function renderAboutSection() {
  const target = document.getElementById('about-section');
  if (target) target.innerHTML = ABOUT_SECTION_HTML;
}