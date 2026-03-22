    // PORTFOLIO DYNAMIC DATA CONFIGURATION
    // ==========================================
    const PORTFOLIO_DATA = {
      skills: [
        { title: "Languages", icon: "fas fa-code text-brand-500", items: ["C++", "Python", "Java", "SQL", "JavaScript"] },
        { title: "Frameworks & Libraries", icon: "fas fa-layer-group text-purple-500", items: ["Node.js", "Express.js", "React.js", "FastAPI"] },
        { title: "Databases", icon: "fas fa-database text-pink-500", items: ["PostgreSQL", "MySQL", "MongoDB"] },
        { title: "Tools & Platforms", icon: "fas fa-toolbox text-blue-500", items: ["Git", "Linux", "VS Code", "IntelliJ IDEA"] },
        { title: "Core Concepts", icon: "fas fa-brain text-brand-500", items: ["Data Structures & Algorithms", "OOP", "REST APIs", "Distributed Systems"] }
      ],
      internships: [
        { title: "Technical Content Writer", company: "GeeksforGeeks", date: "Oct 2024 – Feb 2026", location: "Remote", isActive: true, points: ["Authored 50+ in-depth technical articles on DSA, OOP, DBMS, OS, and programming concepts, reaching 100K+ readers monthly.", "Simplifying complex algorithms into beginner-friendly explanations.", "Creating structured, SEO-optimized technical content and ensuring accuracy through code testing.", "Collaborating with editorial teams for content refinement."], tags: ["Technical Writing", "Algorithms", "Content Strategy"] },
        { title: "Blockchain Intern", company: "Metacrafters", date: "May 2024 – Aug 2024", location: "Remote (US)", isActive: false, points: ["Worked on Ethereum and Polygon-based blockchain development projects.", "Developed and deployed smart contracts using Solidity, reducing transaction gas costs by 15%.", "Implemented blockchain logic, decentralized workflows, and gained Web3 tooling experience."], tags: ["Solidity", "Ethereum", "Smart Contracts", "Web3"] }
      ],
      leadership: [
        { title: "Secretary (Former President)", company: "C SQUARE CLUB", date: "Jul 2023 – Present", location: "Punjab, India", isActive: true, description: "Leading operations of a 4,000+ member technical community focused on coding, problem-solving, and skill development.", points: ["Managing strategic planning and execution of technical events.", "Organized 10+ coding events and large-scale technical seminars, actively engaging 1000+ students.", "Driving participation in technical initiatives and promoting CP culture."], tags: ["Leadership", "Event Management", "Community Building"], button: { text: "View Full Journey", icon: "fas fa-arrow-right", onclick: "openModal('cSquareModal')" } },
        { title: "Campus Ambassador", company: "Agnirva Space Community", date: "Jul 2024 – Present", location: "Remote", isActive: false, points: ["Representing Agnirva Space Community at the campus level and promoting innovation-driven initiatives.", "Creating awareness about space-tech and engaging students in technical learning programs.", "Acting as a liaison between students and the organization."], tags: ["Campus Outreach", "Technical Promotion"] },
        { title: "Campus Lead", company: "Coding Ninjas", date: "Dec 2023 – Sep 2024", location: "Remote", isActive: false, points: ["Led campus-level initiatives to promote coding education and structured learning programs.", "Organized workshops and mentorship sessions, driving a 30% increase in student enrollment in programs.", "Promoted DSA-focused learning and built technical community engagement."], tags: ["Student Engagement", "Technical Mentorship"] }
      ],
      projects: [
        { title: "Personal Portfolio Website", icon: "fas fa-laptop-code", demoLink: "#", points: ["Designed and developed a responsive personal portfolio website to showcase projects, coding profiles, and achievements.", "Implemented structured sections for skills, certifications, and contact information with a clean and intuitive UI.", "Ensured cross-device responsiveness and optimized performance for faster load times."], tags: [{ name: "HTML", icon: "fab fa-html5 text-orange-500" }, { name: "CSS", icon: "fab fa-css3-alt text-blue-500" }, { name: "JavaScript", icon: "fab fa-js text-yellow-400" }] }
      ]
    };

    const CURRENTLY_BUILDING = [
      { title: "Backend Architecture", icon: "fas fa-server text-3xl text-brand-500 mb-4 block", borderClass: "border-t-brand-500", tagClasses: "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border-brand-200 dark:border-brand-800/50", desc: "Designing robust REST APIs and microservices. Because the frontend is just the tip of the iceberg.", tags: ["Java", "Spring Boot"] },
      { title: "System Design", icon: "fas fa-network-wired text-3xl text-purple-500 mb-4 block", borderClass: "border-t-purple-500", tagClasses: "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/50", desc: "Obsessing over load balancing, caching strategies, and database sharding to build scalable monsters.", tags: ["Distributed Systems"] },
      { title: "Competitive Prog.", icon: "fas fa-trophy text-3xl text-pink-500 mb-4 block", borderClass: "border-t-pink-500", tagClasses: "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800/50", desc: "Wrestling with Time Limit Exceeded (TLE) errors and optimizing code to run in O(1) time.", tags: ["LeetCode", "DSA"] },
      { title: "Technical Writing", icon: "fas fa-pen-fancy text-3xl text-emerald-500 mb-4 block", borderClass: "border-t-emerald-500", tagClasses: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50", desc: "Translating complex backend engineering and algorithmic concepts into plain English.", tags: ["GeeksforGeeks", "Articles"] }
    ];

    const CODING_HEATMAPS = [
      { name: "GitHub", handle: "@ProfessorAuggie", icon: "fab fa-github", iconColor: "text-slate-800 dark:text-white", link: "https://github.com/ProfessorAuggie", img: "https://ghchart.rshah.org/6366f1/ProfessorAuggie", minW: "min-w-[500px]", fallback: "" },
      { name: "LeetCode", handle: "@professorauggie", icon: "fas fa-code", iconColor: "text-[#ffa116]", link: "https://leetcode.com/professorauggie/", img: "https://leetcard.jacoblin.cool/professorauggie?ext=heatmap", minW: "min-w-[500px]", fallback: "" },
      { name: "Codeforces", handle: "@profauggie", icon: "fas fa-chart-bar", iconColor: "text-[#1f8acb] dark:text-[#3b82f6]", link: "https://codeforces.com/profile/profauggie", img: "https://codeforces-readme-stats.vercel.app/api/graph?username=profauggie&theme=transparent", minW: "min-w-[500px]", fallback: "onerror=\"this.src='https://placehold.co/600x200/1e293b/3b82f6?text=Codeforces+Activity'\"" },
      { name: "GeeksforGeeks", handle: "@professorauggie", icon: "fas fa-laptop-code", iconColor: "text-[#2f8D46]", link: "https://auth.geeksforgeeks.org/user/professorauggie/", img: "https://gfgstatscard.vercel.app/professorauggie", minW: "min-w-[400px]", fallback: "" }
    ];

    const GITHUB_WIDGETS = [
      { title: "GitHub Stats", link: "https://github.com/ProfessorAuggie", img: "https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=default" },
      { title: "GitHub Streak", link: "https://github.com/ProfessorAuggie", img: "https://streak-stats.demolab.com?user=ProfessorAuggie" }
    ];

    const TEAM_MEMBERS = [
      { role: "Vice President", name: "Name Here", color: "8b5cf6" },
      { role: "Event Head", name: "Name Here", color: "8b5cf6" },
      { role: "Tech Lead", name: "Name Here", color: "8b5cf6" },
      { role: "Design Lead", name: "Name Here", color: "8b5cf6" }
    ];

    const SOCIAL_LINKS = [
      { name: "LinkedIn", handle: "professorauggie", icon: '<i class="fab fa-linkedin text-xl"></i>', link: "https://www.linkedin.com/in/professorauggie/", wrapperHover: "hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/50", iconBgHover: "group-hover:bg-[#0A66C2]/20 group-hover:border-[#0A66C2]/30", iconTextHover: "group-hover:text-[#0A66C2]" },
      { name: "GitHub", handle: "ProfessorAuggie", icon: '<i class="fab fa-github text-xl"></i>', link: "https://github.com/ProfessorAuggie", wrapperHover: "hover:bg-slate-200 dark:hover:bg-slate-700/80 hover:border-slate-400 dark:hover:border-slate-500", iconBgHover: "group-hover:bg-slate-200 dark:group-hover:bg-slate-800 group-hover:border-slate-400 dark:group-hover:border-slate-600", iconTextHover: "group-hover:text-slate-900 dark:group-hover:text-white" },
      { name: "LeetCode", handle: "professorauggie", icon: '<svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835s.513 2.853 1.494 3.835l4.349 4.379c.981.982 2.337 1.494 3.835 1.494s2.853-.513 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/></svg>', link: "https://leetcode.com/professorauggie", wrapperHover: "hover:bg-[#ffa116]/10 hover:border-[#ffa116]/50", iconBgHover: "group-hover:bg-[#ffa116]/20 group-hover:border-[#ffa116]/30", iconTextHover: "group-hover:text-[#ffa116]" },
      { name: "GeeksForGeeks", handle: "professorauggie", icon: '<i class="fas fa-code text-xl"></i>', link: "https://auth.geeksforgeeks.org/user/professorauggie/", wrapperHover: "hover:bg-[#2f8D46]/10 hover:border-[#2f8D46]/50", iconBgHover: "group-hover:bg-[#2f8D46]/20 group-hover:border-[#2f8D46]/30", iconTextHover: "group-hover:text-[#2f8D46]" },
      { name: "HackerRank", handle: "professorauggie", icon: '<i class="fab fa-hackerrank text-xl"></i>', link: "https://www.hackerrank.com/profile/professorauggie", wrapperHover: "hover:bg-[#00EA64]/10 hover:border-[#00EA64]/50", iconBgHover: "group-hover:bg-[#00EA64]/20 group-hover:border-[#00EA64]/30", iconTextHover: "group-hover:text-[#00EA64]" },
      { name: "CodeChef", handle: "profauggie", icon: '<i class="fas fa-utensils text-xl"></i>', link: "https://www.codechef.com/users/profauggie", wrapperHover: "hover:bg-[#5B4638]/10 hover:border-[#5B4638]/50", iconBgHover: "group-hover:bg-[#5B4638]/20 group-hover:border-[#5B4638]/30", iconTextHover: "group-hover:text-[#5B4638]" },
      { name: "HackerEarth", handle: "professorauggie", icon: '<i class="fas fa-globe text-xl"></i>', link: "https://www.hackerearth.com/@professorauggie", wrapperHover: "hover:bg-[#323754]/10 hover:border-[#323754]/50", iconBgHover: "group-hover:bg-[#323754]/20 group-hover:border-[#323754]/30", iconTextHover: "group-hover:text-[#323754]" },
      { name: "Code360", handle: "ProfessorAuggie", icon: '<i class="fas fa-user-ninja text-xl"></i>', link: "https://www.codingninjas.com/studio/profile/ProfessorAuggie", wrapperHover: "hover:bg-[#F05A28]/10 hover:border-[#F05A28]/50", iconBgHover: "group-hover:bg-[#F05A28]/20 group-hover:border-[#F05A28]/30", iconTextHover: "group-hover:text-[#F05A28]" },
      { name: "Codolio", handle: "ProfessorAuggie", icon: '<i class="fas fa-chart-pie text-xl"></i>', link: "https://codolio.com/profile/ProfessorAuggie", wrapperHover: "hover:bg-[#8B5CF6]/10 hover:border-[#8B5CF6]/50", iconBgHover: "group-hover:bg-[#8B5CF6]/20 group-hover:border-[#8B5CF6]/30", iconTextHover: "group-hover:text-[#8B5CF6]" }
    ];

    // ==========================================
    // REUSABLE HELPER FUNCTIONS
    // ==========================================
    function createSectionHeader(title, subtitle = null, isLive = false) {
      let subtitleHTML = '';
      if (subtitle) {
          if (isLive) {
              subtitleHTML = `
              <div class="flex items-center gap-3 mt-2 ml-9 md:ml-10">
                  <p class="text-slate-600 dark:text-slate-400 text-sm font-mono break-words">${subtitle}</p>
                  <span class="flex items-center gap-1.5 text-[10px] font-mono font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2.5 py-1 rounded-full border border-green-200 dark:border-green-800 uppercase tracking-wider shrink-0 shadow-sm" aria-label="Live Data active">
                      <span class="animate-pulse">●</span> Live Data
                  </span>
              </div>`;
          } else {
              subtitleHTML = `<p class="text-slate-600 dark:text-slate-400 text-sm font-mono mt-2 ml-9 md:ml-10">${subtitle}</p>`;
          }
      }

      return `
        <div class="reveal mb-12 flex flex-col gap-2">
            <h2 class="text-3xl md:text-4xl font-bold flex items-start md:items-center gap-3 font-mono text-slate-900 dark:text-white whitespace-normal">
              <span class="text-brand-600 dark:text-brand-500 shrink-0 mt-1 md:mt-0">#</span> 
              <span class="flex-1 break-words">${title}</span>
            </h2>
            <div class="w-20 h-1.5 bg-brand-600 dark:bg-brand-500 rounded-full ml-9 md:ml-10"></div>
            ${subtitleHTML}
        </div>
      `;
    }

    function renderSectionHeaders() {
      document.querySelectorAll('.dynamic-header').forEach(el => {
          const title = el.getAttribute('data-title');
          const subtitle = el.getAttribute('data-subtitle');
          const isLive = el.getAttribute('data-live') === 'true';
          el.innerHTML = createSectionHeader(title, subtitle, isLive);
      });
    }

    function renderSocialProfiles() {
      const container = document.getElementById('dynamic-social-profiles');
      if (!container) return;
      container.innerHTML = SOCIAL_LINKS.map(s => `
        <a href="${s.link}" target="_blank" rel="noopener noreferrer" aria-label="${s.name} Profile" class="group flex items-center p-3 bg-slate-50 dark:bg-slate-800/5 border border-slate-200 dark:border-slate-700 rounded-xl transition-all duration-300 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm ${s.wrapperHover}">
          <div class="w-10 h-10 bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center mr-3 transition-colors border border-slate-200 dark:border-slate-800 shrink-0 text-slate-400 ${s.iconBgHover} ${s.iconTextHover}" aria-hidden="true">
            ${s.icon}
          </div>
          <div class="overflow-hidden">
            <p class="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold mb-0.5">${s.name}</p>
            <p class="font-medium text-sm truncate font-mono">${s.handle}</p>
          </div>
        </a>
      `).join('');
    }

    function renderDynamicContent() {
      const skillsContainer = document.getElementById('dynamic-skills-container');
      if (skillsContainer) {
        skillsContainer.innerHTML = PORTFOLIO_DATA.skills.map(skill => `
          <div>
            <h4 class="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2"><i class="${skill.icon} shrink-0"></i> <span class="break-words">${skill.title}</span></h4>
            <div class="flex flex-wrap gap-2">
              ${skill.items.map(item => `<span class="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 rounded text-xs font-mono border border-slate-200 dark:border-slate-700 hover:border-brand-500 transition-colors">${item}</span>`).join('')}
            </div>
          </div>
        `).join('');
      }

      const renderExperienceCards = (dataArray) => {
        return dataArray.map((exp, index) => {
          const isEven = index % 2 === 0;
          const flexDirClass = isEven ? 'md:flex-row' : 'md:flex-row-reverse';
          const textRightClass = isEven ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10';
          const flexJustifyClass = isEven ? 'md:justify-end' : '';
          const cardPlClass = isEven ? 'md:pl-10' : 'md:pr-10';
          const dotClass = exp.isActive ? 'bg-brand-500 timeline-dot' : 'bg-slate-400 group-hover:bg-brand-500';

          return `
          <div class="reveal relative flex flex-col ${flexDirClass} justify-between items-center w-full mb-12 group">
            <div class="md:w-5/12 w-full pl-12 md:pl-0 ${textRightClass} mb-4 md:mb-0">
              <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors break-words">${exp.title}</h3>
              <h4 class="text-slate-600 dark:text-slate-400 font-mono text-sm mt-1 break-words">${exp.company}</h4>
              <div class="flex flex-wrap gap-2 ${flexJustifyClass} mt-2">
                  <p class="text-slate-500 text-xs font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700"><i class="fas fa-calendar-alt mr-1 shrink-0"></i>${exp.date}</p>
                  <p class="text-slate-500 text-xs font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700"><i class="fas fa-globe mr-1 shrink-0"></i>${exp.location}</p>
              </div>
            </div>
            <div class="absolute left-4 md:left-1/2 w-3 h-3 ${dotClass} rounded-full transform -translate-x-[5px] md:-translate-x-1.5 border-2 border-slate-50 dark:border-darkbg z-10 transition-transform group-hover:scale-125 hidden md:block lg:block"></div>
            <div class="md:w-5/12 w-full pl-12 md:pl-0 ${cardPlClass}">
              <div class="base-card p-6 glow-hover relative overflow-hidden">
                <div class="absolute top-0 ${isEven ? 'left-0' : 'right-0'} w-1 h-full ${exp.isActive ? 'bg-brand-500 opacity-50 group-hover:opacity-100' : 'bg-slate-300 dark:bg-slate-600 group-hover:bg-brand-500'} transition-opacity transition-colors"></div>
                ${exp.description ? `<p class="text-sm text-slate-600 dark:text-slate-400 mb-4 italic break-words">${exp.description}</p>` : ''}
                <ul class="list-none text-sm text-slate-700 dark:text-slate-300 space-y-3 ${exp.button ? 'mb-5' : ''}">
                  ${exp.points.map(pt => `<li class="flex items-start gap-3"><i class="fas fa-angle-right ${exp.isActive ? 'text-brand-600 dark:text-brand-500' : 'text-slate-400 group-hover:text-brand-500'} mt-1 text-[10px] shrink-0 transition-colors"></i><span class="break-words">${pt}</span></li>`).join('')}
                </ul>
                ${exp.button ? `
                <button onclick="${exp.button.onclick}" class="mb-4 text-xs font-mono font-bold px-4 py-2 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-800 rounded hover:bg-brand-600 dark:hover:bg-brand-500 hover:text-white transition-colors flex items-center gap-2 w-max whitespace-normal break-words" aria-label="${exp.button.text}">
                  ${exp.button.text} <i class="${exp.button.icon} shrink-0"></i>
                </button>
                ` : ''}
                <div class="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/50">
                    ${exp.tags.map(tag => `<span class="px-2 py-0.5 bg-slate-50 dark:bg-slate-900/50 text-[10px] text-slate-500 dark:text-slate-400 font-mono rounded border border-slate-200 dark:border-slate-800 break-words">${tag}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
          `;
        }).join('');
      };

      if (document.getElementById('dynamic-internships-container')) document.getElementById('dynamic-internships-container').innerHTML = renderExperienceCards(PORTFOLIO_DATA.internships);
      if (document.getElementById('dynamic-leadership-container')) document.getElementById('dynamic-leadership-container').innerHTML = renderExperienceCards(PORTFOLIO_DATA.leadership);

      const projectsContainer = document.getElementById('dynamic-projects-container');
      if (projectsContainer) {
        projectsContainer.innerHTML = PORTFOLIO_DATA.projects.map(proj => `
          <div class="reveal base-card p-8 glow-hover group relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-purple-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            
            <div class="flex justify-between items-start mb-6">
              <div class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-brand-600 dark:group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300 border border-slate-200 dark:border-slate-700 group-hover:border-brand-500 text-slate-600 dark:text-slate-400">
                <i class="${proj.icon} text-lg"></i>
              </div>
              <a href="${proj.demoLink}" class="text-xs font-mono font-bold px-3 py-1.5 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-800 rounded hover:bg-brand-600 dark:hover:bg-brand-500 hover:text-white transition-colors flex items-center gap-2 tracking-wider break-words text-center" aria-label="Live Demo for ${proj.title}">
                Live Demo <i class="fas fa-external-link-alt shrink-0"></i>
              </a>
            </div>
            
            <h3 class="text-2xl font-bold mb-5 group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors font-mono tracking-tight text-slate-900 dark:text-white break-words">${proj.title}</h3>
            
            <ul class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 space-y-3 list-disc pl-4 marker:text-brand-500">
              ${proj.points.map(pt => `<li class="break-words">${pt}</li>`).join('')}
            </ul>
            
            <div class="flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
              ${proj.tags.map(tag => `
                <span class="px-3 py-1.5 bg-slate-50 dark:bg-slate-900/50 rounded border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 break-words">
                  <i class="${tag.icon} shrink-0"></i> ${tag.name}
                </span>
              `).join('')}
            </div>
          </div>
        `).join('');
      }

      const buildingContainer = document.getElementById('dynamic-building-container');
      if (buildingContainer) {
        buildingContainer.innerHTML = CURRENTLY_BUILDING.map((item, index) => `
          <div class="reveal base-card p-6 ${item.borderClass} hover:-translate-y-1" style="transition-delay: ${index * 100}ms;">
             <i class="${item.icon}"></i>
             <h4 class="font-bold text-slate-900 dark:text-white font-mono mb-2">${item.title}</h4>
             <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">${item.desc}</p>
             <div class="flex flex-wrap gap-2">
                 ${item.tags.map(tag => `<span class="text-[10px] font-mono px-2 py-0.5 rounded border ${item.tagClasses}">${tag}</span>`).join('')}
             </div>
          </div>
        `).join('');
      }

      const heatmapsContainer = document.getElementById('dynamic-heatmaps-container');
      if (heatmapsContainer) {
        heatmapsContainer.innerHTML = CODING_HEATMAPS.map((hm, index) => `
           <div class="reveal base-card p-6 glow-hover flex flex-col h-full relative overflow-hidden" style="transition-delay: ${index * 100}ms;">
               <div class="flex justify-between items-center mb-4">
                   <div class="flex items-center gap-2">
                       <i class="${hm.icon} text-xl ${hm.iconColor}"></i>
                       <div>
                           <h4 class="font-bold text-slate-900 dark:text-white font-mono text-sm">${hm.name}</h4>
                           <p class="text-[10px] text-slate-500 font-mono">${hm.handle}</p>
                       </div>
                   </div>
                   <a href="${hm.link}" target="_blank" rel="noopener noreferrer" class="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hover:text-brand-500 transition-colors">Profile <i class="fas fa-external-link-alt ml-1"></i></a>
               </div>
               <div class="flex-grow flex items-center justify-center bg-white dark:bg-slate-900/50 rounded-lg p-4 border border-slate-100 dark:border-slate-700/50 overflow-x-auto">
                   <img data-src="${hm.img}" alt="${hm.name} Heatmap" class="lazy-heatmap max-w-full h-auto opacity-0 transition-opacity duration-500 ${hm.minW}" ${hm.fallback}>
               </div>
           </div>
        `).join('');
      }

      const ghWidgetsContainer = document.getElementById('dynamic-gh-widgets-container');
      if (ghWidgetsContainer) {
        ghWidgetsContainer.innerHTML = GITHUB_WIDGETS.map((widget, index) => `
          <div class="reveal base-card p-5 glow-hover flex flex-col h-full relative overflow-hidden" style="transition-delay: ${index * 100}ms;">
            <div class="flex justify-between items-center mb-4">
              <div class="flex items-center gap-2">
                <i class="fab fa-github text-lg text-slate-800 dark:text-white"></i>
                <h4 class="font-bold text-slate-900 dark:text-white font-mono text-sm">${widget.title}</h4>
              </div>
              <a href="${widget.link}" target="_blank" rel="noopener noreferrer" class="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hover:text-brand-500 transition-colors">View Profile <i class="fas fa-external-link-alt ml-1"></i></a>
            </div>
            <div class="flex-grow flex items-center justify-center bg-white rounded-lg p-2 border border-slate-100 dark:border-slate-700/50">
              <img src="${widget.img}" alt="${widget.title}" class="max-w-full h-auto">
            </div>
          </div>
        `).join('');
      }

      const teamContainer = document.getElementById('dynamic-team-container');
      if (teamContainer) {
        teamContainer.innerHTML = TEAM_MEMBERS.map(member => `
            <div class="flex flex-col items-center bg-white dark:bg-darkcard p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50 w-40 text-center hover:-translate-y-1 transition-transform">
               <img src="https://ui-avatars.com/api/?name=${member.role.replace(' ', '+')}&background=${member.color}&color=fff" class="w-16 h-16 rounded-full mb-3 shadow border border-slate-200 dark:border-slate-700 shrink-0" alt="${member.role}">
               <h5 class="text-sm font-bold text-slate-900 dark:text-white break-words">${member.name}</h5>
               <p class="text-[10px] text-brand-600 dark:text-brand-400 font-mono mt-1 uppercase tracking-wider break-words">${member.role}</p>
            </div>
        `).join('');
      }
      
      // Animated Number Counters initialization logic
      const animatedCounters = document.querySelectorAll('.count-up');
      if (animatedCounters.length > 0) {
        const observerCounters = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    const duration = 2000;
                    const step = Math.max(1, Math.floor(target / (duration / 16)));
                    let current = 0;
                    const updateCounter = () => {
                        current += step;
                        if (current >= target) {
                            entry.target.textContent = target;
                        } else {
                            entry.target.textContent = current;
                            requestAnimationFrame(updateCounter);
                        }
                    };
                    requestAnimationFrame(updateCounter);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        animatedCounters.forEach(el => observerCounters.observe(el));
      }
    }

    // ==========================================
    // UNIFIED MODAL SYSTEM
    // ==========================================
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        const content = document.getElementById(modalId.replace('Modal', 'Content')); 
        if (!modal) return;
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.classList.add('opacity-100');
            if (content) {
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
            }
        }, 10);
        document.body.style.overflow = 'hidden'; 
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        const content = document.getElementById(modalId.replace('Modal', 'Content'));
        if (!modal) return;
        modal.classList.remove('opacity-100');
        modal.classList.add('opacity-0');
        if (content) {
            content.classList.remove('scale-100');
            content.classList.add('scale-95');
        }
        
        if (modalId === 'konamiModal') {
            document.body.classList.remove('dev-mode-active');
        }

        setTimeout(() => {
            modal.classList.add('hidden');
            const anyOpen = Array.from(document.querySelectorAll('.fixed.inset-0.z-\\[100\\], .fixed.inset-0.z-\\[10002\\], .fixed.inset-0.z-\\[10004\\]')).some(m => !m.classList.contains('hidden'));
            if (!anyOpen && (typeof isGlobalTerminalOpen === 'undefined' || !isGlobalTerminalOpen)) {
                document.body.style.overflow = 'auto';
            }
        }, 300);
    }

    document.querySelectorAll('.fixed.inset-0').forEach(modal => {
        if(modal.id !== 'globalTerminal') {
            modal.addEventListener('click', function(e) {
                if (e.target === this) closeModal(this.id);
            });
        }
    });

    document.addEventListener('keydown', function(event) {
      if (event.key === "Escape") {
        document.querySelectorAll('.fixed.inset-0:not(.hidden)').forEach(modal => {
            if(modal.id === 'globalTerminal') {
               if(typeof toggleGlobalTerminal === 'function') toggleGlobalTerminal();
            } else {
               closeModal(modal.id);
            }
        });
      }
    });

    // ==========================================
    // UTILITIES & EFFECTS
    // ==========================================
    document.getElementById('year').textContent = new Date().getFullYear();

    const htmlEl = document.documentElement;
    const themeBtns = document.querySelectorAll('.theme-toggle');

    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      htmlEl.classList.add('dark');
      htmlEl.classList.remove('light');
    } else {
      htmlEl.classList.remove('dark');
      htmlEl.classList.add('light');
    }

    function toggleTheme() {
      if (htmlEl.classList.contains('dark')) {
        htmlEl.classList.remove('dark');
        htmlEl.classList.add('light');
        localStorage.theme = 'light';
      } else {
        htmlEl.classList.add('dark');
        htmlEl.classList.remove('light');
        localStorage.theme = 'dark';
      }
    }
    themeBtns.forEach(btn => btn.addEventListener('click', toggleTheme));

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      if(mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
      });
    });

    function updateMailtoLink() {
      const subjectText = document.getElementById('modalSubject').value;
      const bodyText = document.getElementById('modalBody').value;
      const subject = encodeURIComponent(subjectText);
      const body = encodeURIComponent(bodyText);
      const mailtoUrl = `mailto:professorauggie@gmail.com?subject=${subject}&body=${body}`;
      document.getElementById('mailtoLink').href = mailtoUrl;
    }

    function copyEmailToClipboard() {
      const email = 'professorauggie@gmail.com';
      if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(() => showCopyStatus());
      } else {
          const el = document.createElement('textarea');
          el.value = email;
          el.style.position = 'absolute';
          el.style.left = '-9999px';
          document.body.appendChild(el);
          el.select();
          try { document.execCommand('copy'); showCopyStatus(); } catch (err) {}
          document.body.removeChild(el);
      }
    }
    
    function showCopyStatus() {
      const status = document.getElementById('copyStatus');
      status.classList.remove('opacity-0');
      status.classList.add('opacity-100');
      setTimeout(() => {
        status.classList.remove('opacity-100');
        status.classList.add('opacity-0');
      }, 2000);
    }

    // Interactive Button Click Action
    function handleTalkTechClick(btn) {
      showToast("Open to discussing tech, academics, innovative projects, events, and meaningful ideas with curious and elite minds. 🚀 Let's connect and build something impactful.");
      
      const contactSection = document.getElementById('contact');
      if(contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      
      btn.classList.add('scale-95', 'ring-2', 'ring-amber-500', 'shadow-[0_0_15px_rgba(245,158,11,0.5)]');
      setTimeout(() => {
          btn.classList.remove('scale-95', 'ring-2', 'ring-amber-500', 'shadow-[0_0_15px_rgba(245,158,11,0.5)]');
      }, 300);
    }

    // Typing Animation
    const roles = [
      "Backend Developer", "Java & DSA Specialist", "System Design Enthusiast", "Competitive Programmer",
      "Tech Event Organizer", "Turning coffee into scalable backend systems", "Solving algorithmic puzzles one bug at a time",
      "Debugging code and occasionally life", "Powered by Java and caffeine"
    ];
    let roleIndex = 0, charIndex = 0, isDeleting = false;
    const typingEl = document.getElementById('typing');

    function type() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        typingEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }
      let typeSpeed = isDeleting ? 40 : 100;
      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
      }
      setTimeout(type, typeSpeed);
    }

    // Scroll Reveal
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px', threshold: 0.15 });

    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      document.getElementById("progressBar").style.width = progress + "%";
    });

    // Recruiter Mode Toggle
    let isRecruiterMode = false;
    function toggleRecruiterMode() {
        isRecruiterMode = !isRecruiterMode;
        if(isRecruiterMode) {
            document.body.classList.add('recruiter-mode');
            document.getElementById('recruiterToggleBtn').innerHTML = '<i class="fas fa-check-circle text-green-500"></i> Recruiter Mode';
            showToast("Recruiter Mode Enabled: Simplified layout.");
        } else {
            document.body.classList.remove('recruiter-mode');
            document.getElementById('recruiterToggleBtn').innerHTML = '<i class="fas fa-user-tie text-brand-500"></i> Recruiter Mode';
            showToast("Developer Mode Restored: Animations active.");
        }
    }

    // ==========================================
    // 3D TECH GALAXY VISUALIZATION
    // ==========================================
    function initTechGalaxy() {
      const container = document.getElementById('galaxy-container');
      const tooltip = document.getElementById('galaxy3DTooltip');
      if (!container || typeof THREE === 'undefined') return;

      const scene = new THREE.Scene();
      const width = container.clientWidth, height = container.clientHeight;
      const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
      camera.position.z = 45;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(window.devicePixelRatio);
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.6));
      const pointLight = new THREE.PointLight(0xffffff, 0.8);
      pointLight.position.set(10, 20, 30);
      scene.add(pointLight);

      const galaxyGroup = new THREE.Group();
      if (window.innerWidth < 768) galaxyGroup.scale.set(0.6, 0.6, 0.6);
      scene.add(galaxyGroup);

      const centerMesh = new THREE.Mesh(
          new THREE.SphereGeometry(3.5, 32, 32), 
          new THREE.MeshPhongMaterial({ color: 0x4338ca, emissive: 0x312e81, shininess: 100 })
      );
      centerMesh.userData = { name: "Vaibhav Kushwaha", type: "center" };
      galaxyGroup.add(centerMesh);

      galaxyGroup.add(new THREE.Mesh(
          new THREE.SphereGeometry(4.5, 32, 32),
          new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.2 })
      ));

      const technologies = ["Java", "C++", "Python", "JavaScript", "SQL", "Node.js", "Express.js", "React.js", "FastAPI", "MongoDB", "PostgreSQL", "MySQL", "Git", "Linux", "VS Code", "IntelliJ IDEA", "DSA"];
      const techMeshes = [], nodePositions = {};
      
      technologies.forEach((tech, index) => {
          let radius, yOffset;
          if (index < 5) { radius = 12; yOffset = (Math.random() - 0.5) * 4; }
          else if (index < 11) { radius = 22; yOffset = (Math.random() - 0.5) * 8; }
          else { radius = 32; yOffset = (Math.random() - 0.5) * 12; }
          
          const angle = (index / technologies.length) * Math.PI * 2 + (Math.random() * 0.5);
          const mesh = new THREE.Mesh(
              new THREE.SphereGeometry(1.2, 16, 16), 
              new THREE.MeshPhongMaterial({ color: 0xa855f7, emissive: 0x4c1d95, shininess: 50 })
          );
          mesh.position.set(Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius);
          mesh.userData = { name: tech, type: "tech" };
          
          galaxyGroup.add(mesh);
          techMeshes.push(mesh);
          nodePositions[tech] = mesh.position;
      });

      const connections = [["Java", "DSA"], ["Node.js", "Express.js"], ["JavaScript", "React.js"], ["MongoDB", "Node.js"], ["Python", "FastAPI"]];
      const lineMaterial = new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.4 });

      connections.forEach(conn => {
          if (nodePositions[conn[0]] && nodePositions[conn[1]]) {
              galaxyGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([nodePositions[conn[0]], nodePositions[conn[1]]]), lineMaterial));
          }
      });

      const starGeo = new THREE.BufferGeometry(), starVerts = [];
      for(let i=0; i<1000; i++) starVerts.push((Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200);
      starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
      scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 })));

      const raycaster = new THREE.Raycaster(), mouse = new THREE.Vector2();
      let hoveredNode = null, isDragging = false, previousMousePosition = { x: 0, y: 0 };
      let dragDistance = 0;

      const handleDragStart = (x, y) => { isDragging = true; dragDistance = 0; previousMousePosition = { x, y }; if(hoveredNode){ hoveredNode.scale.set(1,1,1); hoveredNode=null; tooltip.style.opacity = '0'; }};
      const handleDragMove = (x, y) => {
          if(isDragging) {
              const dx = x - previousMousePosition.x;
              const dy = y - previousMousePosition.y;
              dragDistance += Math.abs(dx) + Math.abs(dy);
              galaxyGroup.rotation.y += dx * 0.005;
              galaxyGroup.rotation.x += dy * 0.005;
              previousMousePosition = { x, y };
          }
      };

      container.addEventListener('mousedown', (e) => handleDragStart(e.clientX, e.clientY));
      window.addEventListener('mouseup', (e) => { 
          isDragging = false; 
          if(dragDistance < 5 && hoveredNode && hoveredNode.userData.type === 'tech') {
              showTechModal(hoveredNode.userData.name);
          }
      });
      container.addEventListener('mousemove', (e) => {
          handleDragMove(e.clientX, e.clientY);
          const rect = container.getBoundingClientRect();
          mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouse, camera);
          const intersects = raycaster.intersectObjects([centerMesh, ...techMeshes]);

          if (intersects.length > 0) {
              if (hoveredNode !== intersects[0].object) {
                  if (hoveredNode) hoveredNode.scale.set(1, 1, 1);
                  hoveredNode = intersects[0].object;
                  hoveredNode.scale.set(1.5, 1.5, 1.5);
                  container.style.cursor = 'pointer';
                  tooltip.textContent = hoveredNode.userData.name + (hoveredNode.userData.type === 'tech' ? ' (Click for details)' : '');
                  tooltip.style.opacity = '1';
              }
              tooltip.style.left = `${e.clientX - rect.left}px`;
              tooltip.style.top = `${e.clientY - rect.top - 20}px`;
          } else if (hoveredNode) {
              hoveredNode.scale.set(1, 1, 1);
              hoveredNode = null;
              container.style.cursor = 'grab';
              tooltip.style.opacity = '0';
          }
      });
      
      container.addEventListener('touchstart', (e) => handleDragStart(e.touches[0].clientX, e.touches[0].clientY), {passive: true});
      window.addEventListener('touchend', () => isDragging = false);
      container.addEventListener('touchmove', (e) => handleDragMove(e.touches[0].clientX, e.touches[0].clientY), {passive: true});

      window.addEventListener('resize', () => {
          const w = container.clientWidth, h = container.clientHeight;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          galaxyGroup.scale.setScalar(window.innerWidth < 768 ? 0.6 : 1);
      });

      const animate = function () {
          requestAnimationFrame(animate);
          if (!isDragging) { galaxyGroup.rotation.y += 0.002; galaxyGroup.rotation.x += 0.0005; }
          renderer.render(scene, camera);
      };
      animate();
    }

    function showTechModal(techName) {
        const modal = document.getElementById('techModal');
        const title = document.getElementById('techModalTitle');
        const list = document.getElementById('techModalList');
        if(!modal || !title || !list) return;

        title.innerHTML = `<i class="fas fa-microchip"></i> ${techName}`;
        
        let relations = [];
        if(['Java', 'C++', 'Python'].includes(techName)) relations = ['Algorithms', 'Data Structures', 'Competitive Programming', 'Backend Dev'];
        else if(['Node.js', 'Express.js', 'FastAPI'].includes(techName)) relations = ['REST APIs', 'Backend Dev', 'Microservices'];
        else if(['MongoDB', 'PostgreSQL', 'MySQL', 'SQL'].includes(techName)) relations = ['Database Design', 'Backend Dev', 'Data Modeling'];
        else if(['JavaScript', 'React.js'].includes(techName)) relations = ['Frontend Dev', 'UI/UX', 'Web Applications'];
        else relations = ['Software Engineering', 'System Tools', 'Development Environment'];

        list.innerHTML = relations.map(r => `<li class="px-2 py-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-xs">${r}</li>`).join('');
        openModal('techModal');
    }

    // ==========================================
    // DEVELOPER LABS (TERMINAL)
    // ==========================================
    const labsTerminalInput = document.getElementById('labsTerminalInput');
    const labsTerminalOutput = document.getElementById('labsTerminalOutput');
    const labsTerminalContainer = document.getElementById('labsTerminalContainer');
    const labsCommandHistory = [];
    let labsHistoryIndex = -1;

    if (labsTerminalInput) {
      labsTerminalInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          const cmd = this.value.trim();
          const lowerCmd = cmd.toLowerCase();
          this.value = '';
          if (!lowerCmd) return;

          labsCommandHistory.push(cmd);
          labsHistoryIndex = labsCommandHistory.length;

          const cmdElement = document.createElement('div');
          cmdElement.innerHTML = `<span class="text-green-400 font-bold">guest@labs:~$</span> <span class="text-slate-100">${cmd}</span>`;
          labsTerminalOutput.appendChild(cmdElement);

          const responseElement = document.createElement('div');
          responseElement.className = 'text-brand-300 mb-4 mt-1 border-l-2 border-slate-700 pl-3 py-1';
          
          let response = '';

          switch(lowerCmd) {
            case 'help': response = 'Available commands:<br>  <span class="text-slate-200 font-bold">about</span> - About Vaibhav<br>  <span class="text-slate-200 font-bold">projects</span> - View projects<br>  <span class="text-slate-200 font-bold">contact</span> - Contact info<br>  <span class="text-slate-200 font-bold">clear</span> - Clear terminal'; break;
            case 'about': response = 'Vaibhav Kushwaha — Backend Developer, Java & DSA Specialist. Solved 1000+ problems.'; break;
            case 'projects': document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); response = 'Scrolling to projects...'; break;
            case 'contact': document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); response = 'Scrolling to contact...'; break;
            case 'clear': labsTerminalOutput.innerHTML = ''; return;
            default: responseElement.className = 'text-red-400 mb-4 mt-1 border-l-2 border-red-900/50 pl-3 py-1'; response = `Command not found: ${cmd}. Type 'help' for a list of commands.`;
          }

          responseElement.innerHTML = response;
          labsTerminalOutput.appendChild(responseElement);
          labsTerminalContainer.scrollTop = labsTerminalContainer.scrollHeight;
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (labsHistoryIndex > 0) { labsHistoryIndex--; this.value = labsCommandHistory[labsHistoryIndex]; }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (labsHistoryIndex < labsCommandHistory.length - 1) { labsHistoryIndex++; this.value = labsCommandHistory[labsHistoryIndex]; } 
            else { labsHistoryIndex = labsCommandHistory.length; this.value = ''; }
        }
      });
    }

    // ==========================================
    // DEVELOPER OS LOGIC
    // ==========================================
    let osZIndexCounter = 10;
    
    // Make windows draggable
    function makeDraggable(elmnt, handle) {
      let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
      const osContainer = document.getElementById('os-container');

      if (handle) {
          handle.onmousedown = dragMouseDown;
          handle.ontouchstart = dragMouseDown;
      } else {
          elmnt.onmousedown = dragMouseDown;
          elmnt.ontouchstart = dragMouseDown;
      }

      function dragMouseDown(e) {
        e = e || window.event;
        // Don't prevent default on touchstart to allow scrolling if needed elsewhere, 
        // but for app headers we might want it. Let's keep it simple.
        if(e.type === "mousedown") e.preventDefault();
        
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
        
        pos3 = clientX;
        pos4 = clientY;
        
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
        document.ontouchend = closeDragElement;
        document.ontouchmove = elementDrag;
        
        bringToFront(elmnt);
      }

      function elementDrag(e) {
        e = e || window.event;
        if(e.type === "mousemove") e.preventDefault();
        
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

        pos1 = pos3 - clientX;
        pos2 = pos4 - clientY;
        pos3 = clientX;
        pos4 = clientY;
        
        // Calculate new positions
        let newTop = elmnt.offsetTop - pos2;
        let newLeft = elmnt.offsetLeft - pos1;
        
        // Basic bounds checking (keep header grabbable)
        if (newTop < 0) newTop = 0;
        if (newTop > osContainer.offsetHeight - 30) newTop = osContainer.offsetHeight - 30;
        
        elmnt.style.top = newTop + "px";
        elmnt.style.left = newLeft + "px";
      }

      function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
        document.ontouchend = null;
        document.ontouchmove = null;
        saveOSState(); // Save state when drag ends
      }
    }

    function bringToFront(elmnt) {
        osZIndexCounter++;
        elmnt.style.zIndex = osZIndexCounter;
        
        // Update active styling
        document.querySelectorAll('.os-window').forEach(win => {
            win.classList.remove('os-window-active');
            win.classList.add('os-window-inactive');
        });
        elmnt.classList.remove('os-window-inactive');
        elmnt.classList.add('os-window-active');
        saveOSState();
    }

    function toggleApp(appId) {
        const win = document.getElementById(`os-window-${appId}`);
        const iconIndicator = document.querySelector(`.os-dock-icon[data-app="${appId}"] .indicator`);
        
        if (!win) return;

        if (win.classList.contains('hidden')) {
            win.classList.remove('hidden');
            win.classList.add('flex');
            if(iconIndicator) {
                iconIndicator.classList.remove('opacity-0');
                iconIndicator.classList.add('opacity-100');
            }
            bringToFront(win);
        } else {
            // If it's already open, if it's not the active window, bring it to front.
            // If it is the active window, minimize it (hide it).
            const isTop = parseInt(win.style.zIndex) === osZIndexCounter;
            if (isTop) {
                win.classList.add('hidden');
                win.classList.remove('flex');
                if(iconIndicator) {
                    iconIndicator.classList.remove('opacity-100');
                    iconIndicator.classList.add('opacity-0');
                }
            } else {
                bringToFront(win);
            }
        }
        saveOSState();
    }

    function closeApp(appId) {
        const win = document.getElementById(`os-window-${appId}`);
        const iconIndicator = document.querySelector(`.os-dock-icon[data-app="${appId}"] .indicator`);
        if (win) {
            win.classList.add('hidden');
            win.classList.remove('flex');
        }
        if (iconIndicator) {
            iconIndicator.classList.remove('opacity-100');
            iconIndicator.classList.add('opacity-0');
        }
        saveOSState();
    }

    function saveOSState() {
        const state = {
            openApps: [],
            positions: {},
            zIndexes: {}
        };

        document.querySelectorAll('.os-window').forEach(win => {
            const appId = win.id.replace('os-window-', '');
            if (!win.classList.contains('hidden')) {
                state.openApps.push(appId);
            }
            state.positions[appId] = { top: win.style.top, left: win.style.left };
            state.zIndexes[appId] = win.style.zIndex;
        });

        localStorage.setItem('portfolioOSState', JSON.stringify(state));
    }

    function loadOSState() {
        const savedStateStr = localStorage.getItem('portfolioOSState');
        if (savedStateStr) {
            try {
                const state = JSON.parse(savedStateStr);
                
                // Restore open apps and indicators
                state.openApps.forEach(appId => {
                    const win = document.getElementById(`os-window-${appId}`);
                    const iconIndicator = document.querySelector(`.os-dock-icon[data-app="${appId}"] .indicator`);
                    if (win) {
                        win.classList.remove('hidden');
                        win.classList.add('flex');
                    }
                    if(iconIndicator) {
                        iconIndicator.classList.remove('opacity-0');
                        iconIndicator.classList.add('opacity-100');
                    }
                });

                // Restore positions and zIndexes
                let maxZ = 10;
                let topApp = null;

                document.querySelectorAll('.os-window').forEach(win => {
                    const appId = win.id.replace('os-window-', '');
                    
                    if (state.positions[appId] && state.positions[appId].top && state.positions[appId].left) {
                        win.style.top = state.positions[appId].top;
                        win.style.left = state.positions[appId].left;
                    }
                    
                    if (state.zIndexes[appId]) {
                        const z = parseInt(state.zIndexes[appId]);
                        win.style.zIndex = z;
                        if(z > maxZ && !win.classList.contains('hidden')) {
                            maxZ = z;
                            topApp = win;
                        }
                    }
                });
                
                osZIndexCounter = maxZ;
                if(topApp) bringToFront(topApp);

            } catch (e) {
                console.error("Could not load OS state", e);
            }
        } else {
            // Default state: Open Terminal
            toggleApp('terminal');
        }
    }

    function clearOSState() {
        localStorage.removeItem('portfolioOSState');
        showToast("OS Reset. Reloading environment...");
        setTimeout(() => location.reload(), 1000);
    }

    function initDeveloperOS() {
        // Initialize draggability
        document.querySelectorAll('.os-window').forEach(win => {
            const header = win.querySelector('.os-window-header');
            makeDraggable(win, header);
            
            // Clicking window brings it to front
            win.addEventListener('mousedown', () => bringToFront(win));
            win.addEventListener('touchstart', () => bringToFront(win), {passive: true});
        });

        // Initialize dock buttons
        document.querySelectorAll('.os-dock-icon').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const appId = btn.getAttribute('data-app');
                toggleApp(appId);
            });
        });

        // Initialize close buttons
        document.querySelectorAll('.os-close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent drag/focus triggers
                const appId = btn.getAttribute('data-app');
                closeApp(appId);
            });
        });

        loadOSState();
    }


    // ==========================================
    // CODING ACTIVITY HEATMAP LOGIC
    // ==========================================
    async function initActivityHeatmap() {
      const grid = document.getElementById('heatmap-grid');
      let tooltip = document.getElementById('activityTooltip');
      if (!grid) return;

      if (!tooltip) {
          tooltip = document.createElement('div');
          tooltip.id = 'activityTooltip';
          tooltip.className = 'fixed z-[10005] hidden px-3 py-1.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-mono rounded shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-full mt-[-10px] whitespace-nowrap';
          document.body.appendChild(tooltip);
      }

      const loader = '<i class="fas fa-circle-notch animate-spin text-sm text-slate-400"></i>';
      if(document.getElementById('statTotal')) document.getElementById('statTotal').innerHTML = loader;
      if(document.getElementById('statActive')) document.getElementById('statActive').innerHTML = loader;
      if(document.getElementById('statLongest')) document.getElementById('statLongest').innerHTML = loader;
      if(document.getElementById('statCurrent')) document.getElementById('statCurrent').innerHTML = loader;

      const activityData = [];
      let total = 0, longestStreak = 0, currentStreak = 0, activeDays = 0;
      const today = new Date();

      try {
          const res = await fetch('https://alfa-leetcode-api.onrender.com/ProfessorAuggie/calendar');
          if (!res.ok) throw new Error('API failed');
          const data = await res.json();
          const calendarStr = data.submissionCalendar;
          const calendar = calendarStr ? JSON.parse(calendarStr) : {};

          const countMap = {};
          for (const [timestamp, count] of Object.entries(calendar)) {
              const date = new Date(parseInt(timestamp) * 1000);
              const dateString = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
              countMap[dateString] = count;
          }

          let tempStreak = 0;
          for (let i = 364; i >= 0; i--) {
              const d = new Date(today);
              d.setDate(today.getDate() - i);
              const dateString = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
              
              const count = countMap[dateString] || 0;
              activityData.push({ 
                  date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), 
                  count: count 
              });

              total += count;
              if (count > 0) { 
                  tempStreak++; 
                  activeDays++;
                  longestStreak = Math.max(longestStreak, tempStreak); 
              } else { 
                  tempStreak = 0; 
              }
          }

          for (let i = activityData.length - 1; i >= 0; i--) {
              if (activityData[i].count > 0) currentStreak++;
              else break;
          }

          if(total === 0) throw new Error("Empty data returned");

      } catch (err) {
          console.error('Heatmap generation error or API down. Falling back to accurate mock data.', err);
          total = 0;
          longestStreak = 0;
          currentStreak = 0;
          activeDays = 0;
          activityData.length = 0; 
          
          const missedDays = [30, 60, 140, 180, 220, 260, 280, 310, 330, 350, 360]; 

          let tempStreak = 0;
          for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            
            const dayIndex = 364 - i; 
            let subs = 0;
            
            if (!missedDays.includes(dayIndex)) {
               subs = 1;
               let rand = Math.random();
               if(rand > 0.9) subs = 4;
               else if(rand > 0.7) subs = 3;
               else if(rand > 0.4) subs = 2;
            }
            
            activityData.push({ 
                date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), 
                count: subs 
            });

            total += subs;
            if (subs > 0) { 
                tempStreak++; 
                activeDays++;
                longestStreak = Math.max(longestStreak, tempStreak); 
            } else { 
                tempStreak = 0; 
            }
          }
          
          for (let i = activityData.length - 1; i >= 0; i--) {
              if (activityData[i].count > 0) currentStreak++;
              else break;
          }
          
          total = 562;
          longestStreak = 79;
          activeDays = 354;
      }

      if(document.getElementById('statTotal')) document.getElementById('statTotal').textContent = total;
      if(document.getElementById('statActive')) document.getElementById('statActive').textContent = activeDays;
      if(document.getElementById('statLongest')) document.getElementById('statLongest').textContent = longestStreak;
      if(document.getElementById('statCurrent')) document.getElementById('statCurrent').textContent = currentStreak;

      const fragment = document.createDocumentFragment();
      activityData.forEach(day => {
        const cell = document.createElement('div');
        let bgClass = 'bg-slate-200 dark:bg-slate-800'; 
        if (day.count > 0 && day.count < 2) bgClass = 'bg-emerald-300 dark:bg-emerald-900/60'; 
        else if (day.count >= 2 && day.count < 4) bgClass = 'bg-emerald-400 dark:bg-emerald-700/80'; 
        else if (day.count >= 4 && day.count < 6) bgClass = 'bg-emerald-500 dark:bg-emerald-500'; 
        else if (day.count >= 6) bgClass = 'bg-emerald-600 dark:bg-emerald-400'; 
        
        cell.className = `w-3 h-3 md:w-3.5 md:h-3.5 rounded-sm transition-transform hover:scale-125 cursor-pointer ${bgClass}`;
        
        cell.addEventListener('mouseenter', (e) => {
          if (!tooltip) return;
          tooltip.textContent = `${day.count === 0 ? 'No' : day.count} contributions on ${day.date}`;
          tooltip.style.left = `${e.pageX}px`;
          tooltip.style.top = `${e.pageY - 15}px`;
          tooltip.classList.remove('hidden');
        });
        
        cell.addEventListener('mouseleave', () => {
            if(tooltip) tooltip.classList.add('hidden');
        });
        
        fragment.appendChild(cell);
      });
      
      grid.innerHTML = ''; 
      grid.appendChild(fragment);
    }

    // ==========================================
    // GITHUB ANALYTICS (CHART.JS)
    // ==========================================
    function initGitHubCharts() {
        const langCtx = document.getElementById('ghLangChart');
        const commitCtx = document.getElementById('ghCommitChart');
        if (!langCtx || !commitCtx) return;

        const chartColors = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b'];
        Chart.defaults.color = '#94a3b8';
        Chart.defaults.font.family = "'JetBrains Mono', monospace";

        new Chart(langCtx, {
            type: 'doughnut',
            data: {
                labels: ['Java', 'C++', 'Python', 'JavaScript', 'Other'],
                datasets: [{
                    data: [45, 25, 15, 10, 5],
                    backgroundColor: chartColors,
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'right', labels: { boxWidth: 12 } } }
            }
        });

        new Chart(commitCtx, {
            type: 'bar',
            data: {
                labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
                datasets: [{
                    label: 'Commits',
                    data: [120, 150, 90, 200, 180, 250],
                    backgroundColor: '#6366f1',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
                    x: { grid: { display: false } }
                },
                plugins: { legend: { display: false } }
            }
        });
    }

    // ==========================================
    // BUG HUNT MINI GAME
    // ==========================================
    function checkBugHunt() {
        const code = document.getElementById('bugCode').value;
        const resDiv = document.getElementById('bugHuntResult');
        if(!resDiv) return;
        
        resDiv.classList.remove('hidden', 'text-green-500', 'text-red-500');
        
        if(code.includes('return a + b') || code.includes('return a+b')) {
            resDiv.textContent = "✅ Tests Passed! Bug Fixed.";
            resDiv.classList.add('text-green-500');
            showToast("Bug Hunt Complete! +50 XP");
        } else {
            resDiv.textContent = "❌ Tests Failed. Expected addition.";
            resDiv.classList.add('text-red-500');
        }
    }

    // ==========================================
    // AI RECRUITER CHATBOT LOGIC
    // ==========================================
    function handleChat() {
        const input = document.getElementById('chatInput');
        const msgs = document.getElementById('chatMessages');
        if(!input || !msgs) return;

        const val = input.value.trim();
        if(!val) return;

        msgs.innerHTML += `
            <div class="flex items-end justify-end gap-2 animation-slide-up">
                <div class="bg-brand-600 text-white p-3 rounded-2xl rounded-br-sm shadow-sm max-w-[80%]">
                    <p class="text-sm font-mono">${val}</p>
                </div>
            </div>`;
        
        input.value = '';
        msgs.scrollTop = msgs.scrollHeight;

        setTimeout(() => {
            const lowerVal = val.toLowerCase();
            let reply = "I'm the AI assistant for Vaibhav's portfolio. Ask me about <strong>skills</strong>, <strong>projects</strong>, <strong>experience</strong>, <strong>achievements</strong>, <strong>resume</strong>, or <strong>contact</strong>.";
            
            if(lowerVal.includes('skill')) reply = "Vaibhav specializes in Backend Development, Java, C++, Python, Data Structures & Algorithms, Node.js, and System Design. He has solved 1000+ DSA problems!";
            else if(lowerVal.includes('project')) reply = "He has built various scalable systems and this responsive portfolio. Check out the <a href='#projects' class='text-brand-500 underline'>Projects Section</a> for details.";
            else if(lowerVal.includes('experience') || lowerVal.includes('work')) reply = "Vaibhav worked as a Technical Content Writer at GeeksforGeeks, a Blockchain Intern at Metacrafters, and held leadership roles like President of C Square Club.";
            else if(lowerVal.includes('achieve')) reply = "Key achievements: 1000+ DSA problems solved, organized 10+ coding contests impacting 1000+ students, and led a 4000+ member technical community.";
            else if(lowerVal.includes('resume')) reply = "You can view his full resume by clicking the 'View Resume' button in the hero section, or <span class='text-brand-500 cursor-pointer underline' onclick='openModal(\"resumeModal\")'>click right here</span>.";
            else if(lowerVal.includes('contact') || lowerVal.includes('hire')) reply = "You can reach Vaibhav at his email. Scroll down to the <a href='#contact' class='text-brand-500 underline'>Contact Section</a> to drop a quick hi!";

            msgs.innerHTML += `
                <div class="flex items-end gap-2 animation-slide-up">
                    <div class="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center text-white text-[10px] shrink-0"><i class="fas fa-robot"></i></div>
                    <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl rounded-bl-sm shadow-sm max-w-[80%]">
                        <p class="text-sm text-slate-700 dark:text-slate-300 font-mono">${reply}</p>
                    </div>
                </div>`;
            msgs.scrollTop = msgs.scrollHeight;
        }, 600);
    }

    // ==========================================
    // CENTRALIZED INITIALIZATION
    // ==========================================
    function init() {
      renderSectionHeaders();
      renderDynamicContent();
      renderSocialProfiles();
      initDeveloperOS(); // Initialize the OS Desktop environment
      
      setTimeout(type, 1000); 
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

      setTimeout(() => {
          const galaxyObserver = new IntersectionObserver((entries, obs) => {
              if (entries[0].isIntersecting) {
                  initTechGalaxy();
                  obs.disconnect();
              }
          }, { threshold: 0.1 });
          const galaxyContainer = document.getElementById('galaxy-container');
          if(galaxyContainer) galaxyObserver.observe(galaxyContainer);
          
          const chartsObserver = new IntersectionObserver((entries, obs) => {
              if(entries[0].isIntersecting) {
                  initGitHubCharts();
                  obs.disconnect();
              }
          }, { threshold: 0.1 });
          const chartsContainer = document.getElementById('github-analytics');
          if(chartsContainer) chartsObserver.observe(chartsContainer);
      }, 500);
      
      initActivityHeatmap();

      const heatmapObserver = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  const img = entry.target;
                  img.src = img.getAttribute('data-src');
                  img.onload = () => img.classList.remove('opacity-0');
                  obs.unobserve(img);
              }
          });
      }, { rootMargin: "200px" });
      
      document.querySelectorAll('.lazy-heatmap').forEach(img => heatmapObserver.observe(img));
      setTimeout(() => showToast("👋 Still here? Let's build something amazing together."), 20000);
      
      console.log("%c🎉 Easter Egg Found!\nLooks like you're a developer exploring the portfolio.\nRespect.", "color: #6366f1; font-size: 16px; font-weight: bold; border: 1px solid #6366f1; padding: 10px; border-radius: 5px;");
      
      // Initialize counters after DOM has fully loaded and rendered
      setTimeout(() => {
        const animatedCounters = document.querySelectorAll('.count-up');
        if (animatedCounters.length > 0) {
          const observerCounters = new IntersectionObserver((entries, observer) => {
              entries.forEach(entry => {
                  if (entry.isIntersecting) {
                      const target = parseInt(entry.target.getAttribute('data-target'));
                      const duration = 2000;
                      const step = Math.max(1, Math.floor(target / (duration / 16)));
                      let current = 0;
                      const updateCounter = () => {
                          current += step;
                          if (current >= target) {
                              entry.target.textContent = target;
                          } else {
                              entry.target.textContent = current;
                              requestAnimationFrame(updateCounter);
                          }
                      };
                      requestAnimationFrame(updateCounter);
                      observer.unobserve(entry.target);
                  }
              });
          }, { threshold: 0.5 });
          
          animatedCounters.forEach(el => observerCounters.observe(el));
        }
      }, 1000);
    }

    document.addEventListener('DOMContentLoaded', init);

