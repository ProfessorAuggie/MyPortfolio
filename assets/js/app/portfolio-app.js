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
      const containers = document.querySelectorAll('[data-social-profiles]');
        if (!containers || containers.length === 0) return; // no-op when no target container exists
      const profileHTML = SOCIAL_LINKS.map(s => `
        <a href="${s.link}" target="_blank" rel="noopener noreferrer" aria-label="${s.name} Profile" class="group flex items-center p-3 rounded-xl transition-all duration-300 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm ${s.wrapperHover}">
          <div class="icon-box bg-white dark:bg-slate-900 rounded-lg transition-colors border border-slate-200 dark:border-slate-800 shrink-0 ${s.iconBgHover} ${s.iconTextHover}" aria-hidden="true">
            <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center">${s.icon}</div>
          </div>
          <div class="overflow-hidden ml-3">
            <p class="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-bold mb-0.5">${s.name}</p>
            <p class="handle text-sm truncate">${s.handle}</p>
          </div>
        </a>
      `).join('');

      containers.forEach(container => {
        container.innerHTML = profileHTML;
      });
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
        projectsContainer.innerHTML = PORTFOLIO_DATA.projects.map((proj, projIndex) => `
          <div class="reveal base-card p-8 glow-hover group relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-purple-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            
            <div class="flex justify-between items-start gap-4 mb-6">
              <div class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-brand-600 dark:group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300 border border-slate-200 dark:border-slate-700 group-hover:border-brand-500 text-slate-600 dark:text-slate-400">
                <i class="${proj.icon} text-lg"></i>
              </div>
              <div class="flex flex-wrap gap-2 justify-end">
                ${proj.demoLink && proj.demoLink !== '#' ? `
                  <a href="${proj.demoLink}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono font-bold px-3 py-1.5 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-800 rounded hover:bg-brand-600 dark:hover:bg-brand-500 hover:text-white transition-colors flex items-center gap-2 tracking-wider break-words text-center" aria-label="Live Demo for ${proj.title}">
                    Live Demo <i class="fas fa-external-link-alt shrink-0"></i>
                  </a>
                ` : ''}
                ${proj.sourceLink ? `
                  <a href="${proj.sourceLink}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono font-bold px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 tracking-wider break-words text-center" aria-label="Source Code for ${proj.title}">
                    Source Code <i class="fab fa-github shrink-0"></i>
                  </a>
                ` : ''}
                <button onclick="openProjectModal(${projIndex})" class="text-xs font-mono font-bold px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors flex items-center gap-2 tracking-wider break-words text-center" aria-label="Details for ${proj.title}">
                  Details <i class="fas fa-info-circle shrink-0"></i>
                </button>
              </div>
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

      // Open project details modal and populate content
      window.openProjectModal = function(index) {
        const proj = PORTFOLIO_DATA.projects[index];
        if (!proj) return;
        const titleEl = document.getElementById('projectModalTitle');
        const pointsEl = document.getElementById('projectModalPoints');
        const tagsEl = document.getElementById('projectModalTags');
        const linksEl = document.getElementById('projectModalLinks');
        if (titleEl) titleEl.textContent = proj.title;
        if (pointsEl) pointsEl.innerHTML = proj.points.map(pt => `<li class="mb-2">${pt}</li>`).join('');
        if (tagsEl) tagsEl.innerHTML = (proj.tags || []).map(tag => `<span class="px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30 text-slate-700 dark:text-slate-300">${tag.name}</span>`).join('');
        if (linksEl) {
          linksEl.innerHTML = '';
          if (proj.demoLink && proj.demoLink !== '#') {
            linksEl.innerHTML += `<a href="${proj.demoLink}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-mono">Live Demo</a>`;
          }
          if (proj.sourceLink) {
            linksEl.innerHTML += `<a href="${proj.sourceLink}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 border border-slate-300 dark:border-slate-700 ml-2 rounded-md text-sm font-mono">Source Code</a>`;
          }
        }
        openModal('projectModal');
      };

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

        // Coding heatmaps removed per user request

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
      // Save last focused element for restoring focus on close
      modal._lastFocused = document.activeElement;
      // Hide main content from screen readers
      const main = document.querySelector('main');
      if (main) main.setAttribute('aria-hidden', 'true');
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.classList.add('opacity-100');
            if (content) {
                content.classList.remove('scale-95');
                content.classList.add('scale-100');
          content.setAttribute('tabindex', '-1');
          content.focus();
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
        
        setTimeout(() => {
            modal.classList.add('hidden');
        // Restore main content visibility to assistive tech
        const main = document.querySelector('main');
        if (main) main.removeAttribute('aria-hidden');
        const anyOpen = Array.from(document.querySelectorAll('.fixed.inset-0.z-\[100\], .fixed.inset-0.z-\[10004\]')).some(m => !m.classList.contains('hidden'));
          if (!anyOpen) {
                document.body.style.overflow = 'auto';
            }
        // Restore focus
        if (modal && modal._lastFocused) try { modal._lastFocused.focus(); } catch (e) {}
        }, 300);
    }

    document.querySelectorAll('.fixed.inset-0').forEach(modal => {
      modal.addEventListener('click', function(e) {
        if (e.target === this) closeModal(this.id);
      });
    });

    document.addEventListener('keydown', function(event) {
      if (event.key === "Escape") {
        document.querySelectorAll('.fixed.inset-0:not(.hidden)').forEach(modal => {
            closeModal(modal.id);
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

    function updateGithubWidgetsTheme() {
      const isDark = document.documentElement.classList.contains('dark');
      const statsTheme = isDark ? 'tokyonight' : 'default';
      const streakTheme = isDark ? 'tokyonight' : 'default';

      const widgets = document.querySelectorAll('#dynamic-gh-widgets-container img');
      if (widgets && widgets.length >= 2) {
        widgets[0].src = `https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=${statsTheme}`;
        widgets[1].src = `https://streak-stats.demolab.com?user=ProfessorAuggie&theme=${streakTheme}`;
      }

      const trophiesImg = document.getElementById('github-trophies-img');
      if (trophiesImg) {
        const trophyTheme = isDark ? 'tokyonight' : 'flat';
        trophiesImg.src = `https://github-profile-trophy.vercel.app/?username=ProfessorAuggie&theme=${trophyTheme}`;
      }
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
      updateGithubWidgetsTheme();
    }
    themeBtns.forEach(btn => btn.addEventListener('click', toggleTheme));

    function initMiniTerminal() {
      const input = document.getElementById('miniTerminal');
      const output = document.getElementById('terminalOutput');
      if (!input || !output) return;

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const command = input.value.trim().toLowerCase();
          input.value = '';
          if (!command) return;

          let response = '';
          switch (command) {
            case 'help':
              response = 'Available commands:\n  about           - Go to About section\n  experience      - Go to Experience section\n  projects        - Go to Projects section\n  coding-profiles - Go to Coding Profiles\n  testimonials    - Go to Testimonials & Recommendations\n  contact         - Go to Contact section\n  theme           - Toggle light/dark theme\n  clear           - Clear terminal output\n  help            - Show this menu';
              break;
            case 'about':
              response = 'Navigating to ./about...';
              setTimeout(() => { window.location.hash = '#/about'; }, 500);
              break;
            case 'experience':
              response = 'Navigating to ./experience...';
              setTimeout(() => { window.location.hash = '#/experience'; }, 500);
              break;
            case 'projects':
              response = 'Navigating to ./projects...';
              setTimeout(() => { window.location.hash = '#/projects'; }, 500);
              break;
            case 'coding-profiles':
            case 'profiles':
              response = 'Navigating to ./coding-profiles...';
              setTimeout(() => { window.location.hash = '#/coding-profiles'; }, 500);
              break;
            case 'testimonials':
              response = 'Navigating to ./testimonials...';
              setTimeout(() => { window.location.hash = '#/testimonials'; }, 500);
              break;
            case 'contact':
              response = 'Navigating to ./contact...';
              setTimeout(() => { window.location.hash = '#/contact'; }, 500);
              break;
            case 'theme':
              response = 'Toggling system theme...';
              toggleTheme();
              break;
            case 'clear':
              output.textContent = '';
              return;
            default:
              response = `command not found: '${command}'. Type 'help' for a list of commands.`;
          }
          
          if (output.textContent) {
            output.textContent += `\n$ ${command}\n${response}`;
          } else {
            output.textContent = `$ ${command}\n${response}`;
          }
          output.scrollTop = output.scrollHeight;
        }
      });
    }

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
          navigator.clipboard.writeText(email).then(() => { showCopyStatus(); showToast('Email copied to clipboard', {variant: 'success'}); });
        } else {
          const el = document.createElement('textarea');
          el.value = email;
          el.style.position = 'absolute';
          el.style.left = '-9999px';
          document.body.appendChild(el);
          el.select();
          try { document.execCommand('copy'); showCopyStatus(); showToast('Email copied to clipboard', {variant: 'success'}); } catch (err) {}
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

    // Simple toast notification utility
    function showToast(message, options = {}) {
      try {
        const duration = options.duration || 3500;
        const variant = options.variant || '';
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        if (variant === 'success') toast.classList.add('toast-success');
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.innerHTML = `<div class="flex-1">${message}</div><button class="toast-close" aria-label="Dismiss">&times;</button>`;
        container.appendChild(toast);
        // trigger show animation
        requestAnimationFrame(() => toast.classList.add('show'));
        const remove = () => {
          toast.classList.remove('show');
          setTimeout(() => toast.remove(), 300);
        };
        const to = setTimeout(remove, duration);
        toast.querySelector('.toast-close').addEventListener('click', () => { clearTimeout(to); remove(); });
        return toast;
      } catch (e) { console.warn('Toast error', e); }
    }

    // Interactive Button Click Action
    function handleTalkTechClick(btn) {
      showToast("Open to discussing tech, academics, innovative projects, events, and meaningful ideas with curious and elite minds. 🚀 Let's connect and build something impactful.");
      
      if (window.location.hash !== '#/contact') {
        window.location.hash = '#/contact';
      }
      
      btn.classList.add('scale-95', 'ring-2', 'ring-amber-500', 'shadow-[0_0_15px_rgba(245,158,11,0.5)]');
      setTimeout(() => {
          btn.classList.remove('scale-95', 'ring-2', 'ring-amber-500', 'shadow-[0_0_15px_rgba(245,158,11,0.5)]');
      }, 300);
    }

    // Typing Animation
    const roles = HOME_SECTION_DATA.roles;
    let typingTimer = null;

    function stopTypingAnimation() {
      if (typingTimer) {
        clearTimeout(typingTimer);
        typingTimer = null;
      }
    }

    function startTypingAnimation() {
      const typingEl = document.getElementById('typing');
      if (!typingEl) return;
      stopTypingAnimation();

      let roleIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      const type = () => {
        const activeTypingEl = document.getElementById('typing');
        if (!activeTypingEl) return;

        const currentRole = roles[roleIndex];
        if (isDeleting) {
          activeTypingEl.textContent = currentRole.substring(0, charIndex - 1);
          charIndex--;
        } else {
          activeTypingEl.textContent = currentRole.substring(0, charIndex + 1);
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

        typingTimer = setTimeout(type, typeSpeed);
      };

      type();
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

    function observeReveals() {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    function getCurrentRouteKey() {
      const routeKey = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
      return routeKey || 'home';
    }

    function updateHomeQuote() {
      const randomQuote = HOME_SECTION_DATA.quotes[Math.floor(Math.random() * HOME_SECTION_DATA.quotes.length)];
      const quoteEl = document.getElementById('devQuote');
      if (quoteEl) quoteEl.textContent = `"${randomQuote}"`;
    }

    function syncRouteContent() {
      renderSectionHeaders();
      renderSocialProfiles();
      renderDynamicContent();
      observeReveals();

      if (getCurrentRouteKey() === 'home') {
        updateHomeQuote();
        startTypingAnimation();
        initMiniTerminal();
      } else {
        stopTypingAnimation();
      }
      updateGithubWidgetsTheme();
    }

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

    // Tech Galaxy visualization removed.

    // Coding activity heatmap logic removed

    // ==========================================
    // CENTRALIZED INITIALIZATION
    // ==========================================
    function init() {
      syncRouteContent();

      window.addEventListener('route:change', (event) => {
        syncRouteContent();
      });

        // Tech Galaxy initialization removed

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
      // Wire mailto link to show a quick confirmation toast
      const mailtoEl = document.getElementById('mailtoLink');
      if (mailtoEl) {
        mailtoEl.addEventListener('click', () => showToast('Opening your email client...', { duration: 2200, variant: 'success' }));
      }
      setTimeout(() => showToast("👋 Still here? Let's build something amazing together."), 20000);

      // Lightweight analytics loader (opt-in via meta[name="analytics-domain"])
      try {
        const meta = document.querySelector('meta[name="analytics-domain"]');
        if (meta && meta.content && meta.content.trim().length > 0) {
          const domain = meta.content.trim();
          // Load Plausible analytics as a lightweight option
          const s = document.createElement('script');
          s.defer = true;
          s.setAttribute('data-domain', domain);
          s.src = 'https://plausible.io/js/plausible.js';
          document.head.appendChild(s);
        }
      } catch (e) { console.warn('Analytics loader skipped', e); }
      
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

