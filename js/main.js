// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const toggleCircle = document.querySelector('.toggle-circle');

const setInitialTheme = () => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    body.classList.add('dark');
  } else {
    body.classList.remove('dark');
  }
};

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

setInitialTheme();

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
  mobileMenu.classList.toggle('hidden');
  mobileMenuBtn.innerHTML = !isExpanded ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Typing Effect
const typingElement = document.getElementById('typing');
const roles = ["Backend Java Developer", "DSA Specialist", "System Design Enthusiast", "Competitive Programmer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentRole.length) {
    setTimeout(() => isDeleting = true, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }

  setTimeout(type, isDeleting ? 50 : 150);
}

// Scroll Progress Bar
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrollTotal = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = (window.scrollY / scrollTotal) * 100;
  progressBar.style.width = `${scrollPercent}%`;
});

// Reveal on Scroll
const revealSections = () => {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  const revealPoint = 100;

  reveals.forEach(reveal => {
    const revealTop = reveal.getBoundingClientRect().top;
    if (revealTop < windowHeight - revealPoint) {
      reveal.classList.add('active');
    }
  });
};
window.addEventListener('scroll', revealSections);

// Year for footer
document.getElementById('year').textContent = new Date().getFullYear();

// ...existing code...
document.getElementById('year').textContent = new Date().getFullYear();

// Recruiter Mode Toggle
let isRecruiterMode = true; // Enabled by default

function toggleRecruiterMode() {
    isRecruiterMode = !isRecruiterMode;
    updateRecruiterMode();
}

function updateRecruiterMode() {
    const recruiterToggleBtn = document.getElementById('recruiterToggleBtn');
    if (isRecruiterMode) {
        document.body.classList.add('recruiter-mode');
        if (recruiterToggleBtn) {
            recruiterToggleBtn.innerHTML = '<i class="fas fa-check-circle text-green-500"></i> Recruiter Mode';
        }
        showToast("Recruiter Mode Enabled: Simplified layout.");
    } else {
        document.body.classList.remove('recruiter-mode');
        if (recruiterToggleBtn) {
            recruiterToggleBtn.innerHTML = '<i class="fas fa-user-tie text-brand-500"></i> Recruiter Mode';
        }
        showToast("Recruiter Mode Disabled: Full experience restored.");
        // If galaxy doesn't exist, initialize it
        if (!window.galaxy) {
            initGalaxy();
        }
    }
}

// Set initial state for Recruiter Mode on page load
document.addEventListener('DOMContentLoaded', () => {
    updateRecruiterMode();
    
    // Make sure the toggle button exists before adding event listener
    const recruiterToggleBtn = document.getElementById('recruiterToggleBtn');
    if(recruiterToggleBtn) {
        recruiterToggleBtn.addEventListener('click', toggleRecruiterMode);
    }
    const recruiterToggleBtnMobile = document.querySelector('.mobile-link[onclick*="toggleRecruiterMode"]');
    if(recruiterToggleBtnMobile) {
        recruiterToggleBtnMobile.addEventListener('click', (e) => {
            e.preventDefault(); // prevent navigation
            toggleRecruiterMode();
        });
    }
});


// Modal Logic
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
// ...existing code...

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('opacity-100');
  modal.querySelector('.modal-content, #cSquareContent, #resumeContent, #techContent, #globalTerminalContent').classList.remove('scale-100');
  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}

// Close modals with Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(modal => {
      if (!modal.classList.contains('hidden')) {
        closeModal(modal.id);
      }
    });
    if (!document.getElementById('globalTerminal').classList.contains('hidden')) {
      toggleGlobalTerminal();
    }
  }
});

// Close modal on backdrop click
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal(modal.id);
    }
  });
});

// Mini Terminal Logic
const terminalInput = document.getElementById('miniTerminal');
const terminalOutput = document.getElementById('terminalOutput');
const terminalCommands = {
  'help': 'Available commands: help, about, skills, contact, clear',
  'about': 'Vaibhav Kushwaha: A backend-focused Java Developer and DSA Specialist.',
  'skills': 'Java, DSA, System Design, Backend Development, Competitive Programming.',
  'contact': 'You can reach me at professorauggie@gmail.com',
  'clear': () => { terminalOutput.textContent = ''; return ''; }
};

terminalInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const command = terminalInput.value.trim().toLowerCase();
    if (command in terminalCommands) {
      const output = typeof terminalCommands[command] === 'function' ? terminalCommands[command]() : terminalCommands[command];
      terminalOutput.textContent = output;
    } else if (command) {
      terminalOutput.textContent = `Command not found: ${command}`;
    } else {
      terminalOutput.textContent = '';
    }
    terminalInput.value = '';
  }
});

// Initial call
revealSections();
type();

document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Skills
    const skillsContainer = document.getElementById('dynamic-skills-container');
    PORTFOLIO_DATA.skills.forEach(category => {
        const categoryEl = document.createElement('div');
        categoryEl.innerHTML = `
            <h4 class="text-base font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-3 font-mono">
                <i class="${category.icon}"></i> ${category.title}
            </h4>
            <div class="flex flex-wrap gap-2">
                ${category.items.map(item => `<span class="skill-chip">${item}</span>`).join('')}
            </div>
        `;
        skillsContainer.appendChild(categoryEl);
    });

    // Dynamic "Currently Building"
    const buildingContainer = document.getElementById('dynamic-building-container');
    CURRENTLY_BUILDING.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = `reveal base-card p-8 glow-hover relative overflow-hidden border-t-4 ${item.borderClass}`;
        itemEl.innerHTML = `
            ${item.icon}
            <h4 class="text-xl font-bold text-slate-900 dark:text-white mb-2 font-mono">${item.title}</h4>
            <p class="text-sm text-slate-600 dark:text-slate-400 mb-4">${item.desc}</p>
            <div class="flex flex-wrap gap-2">
                ${item.tags.map(tag => `<span class="px-2.5 py-1 text-[10px] font-mono font-semibold rounded-full border ${item.tagClasses}">${tag}</span>`).join('')}
            </div>
        `;
        buildingContainer.appendChild(itemEl);
    });

    // Dynamic Internships
    const internshipsContainer = document.getElementById('dynamic-internships-container');
    PORTFOLIO_DATA.internships.forEach((internship, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = `reveal relative flex items-start md:justify-normal md:odd:flex-row-reverse group ${internship.isActive ? 'is-active' : ''}`;
        itemEl.innerHTML = `
            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 ${internship.isActive ? 'border-brand-500 bg-brand-50' : 'border-slate-300 bg-slate-50'} text-brand-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 dark:bg-darkcard dark:border-slate-700">
                <i class="fas fa-briefcase text-sm ${internship.isActive ? 'text-brand-500' : 'text-slate-500'}"></i>
            </div>
            <div class="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] base-card p-6">
                <div class="flex items-center justify-between mb-1">
                    <h4 class="text-base font-bold text-slate-900 dark:text-white">${internship.title}</h4>
                    <span class="text-[10px] font-mono font-bold ${internship.isActive ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full border border-green-200 dark:border-green-800' : ''}">${internship.isActive ? 'Current' : ''}</span>
                </div>
                <p class="text-sm font-semibold text-brand-600 dark:text-brand-400 mb-2">${internship.company}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 font-mono mb-4">${internship.date} &bull; ${internship.location}</p>
                <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2 text-sm marker:text-brand-500">
                    ${internship.points.map(point => `<li>${point}</li>`).join('')}
                </ul>
                <div class="flex flex-wrap gap-2 mt-4">
                    ${internship.tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        internshipsContainer.appendChild(itemEl);
    });

    // Dynamic Leadership
    const leadershipContainer = document.getElementById('dynamic-leadership-container');
    PORTFOLIO_DATA.leadership.forEach(role => {
        const itemEl = document.createElement('div');
        itemEl.className = `reveal relative flex items-start md:justify-normal md:odd:flex-row-reverse group ${role.isActive ? 'is-active' : ''}`;
        itemEl.innerHTML = `
            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 ${role.isActive ? 'border-purple-500 bg-purple-50' : 'border-slate-300 bg-slate-50'} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 dark:bg-darkcard dark:border-slate-700">
                <i class="fas fa-users text-sm ${role.isActive ? 'text-purple-500' : 'text-slate-500'}"></i>
            </div>
            <div class="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] base-card p-6">
                <h4 class="text-base font-bold text-slate-900 dark:text-white">${role.title}</h4>
                <p class="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-2">${role.company}</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 font-mono mb-4">${role.date} &bull; ${role.location}</p>
                <p class="text-sm text-slate-600 dark:text-slate-400 mb-4">${role.description || ''}</p>
                <ul class="list-disc pl-5 text-slate-600 dark:text-slate-300 space-y-2 text-sm marker:text-purple-500">
                    ${role.points.map(point => `<li>${point}</li>`).join('')}
                </ul>
                <div class="flex flex-wrap gap-2 mt-4">
                    ${role.tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('')}
                </div>
                ${role.button ? `<button onclick="${role.button.onclick}" class="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2 font-mono">${role.button.text} <i class="${role.button.icon}"></i></button>` : ''}
            </div>
        `;
        leadershipContainer.appendChild(itemEl);
    });

    // Dynamic Projects
    const projectsContainer = document.getElementById('dynamic-projects-container');
    PORTFOLIO_DATA.projects.forEach(project => {
        const itemEl = document.createElement('div');
        itemEl.className = 'reveal base-card p-6 flex flex-col md:flex-row gap-6 items-start glow-hover';
        itemEl.innerHTML = `
            <div class="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-3xl text-brand-500 border border-slate-200 dark:border-slate-700 shrink-0">
                <i class="${project.icon}"></i>
            </div>
            <div class="flex-grow">
                <h4 class="text-lg font-bold text-slate-900 dark:text-white mb-2">${project.title}</h4>
                <ul class="list-disc pl-5 text-slate-600 dark:text-slate-400 space-y-2 text-sm marker:text-brand-500 mb-4">
                    ${project.points.map(point => `<li>${point}</li>`).join('')}
                </ul>
                <div class="flex flex-wrap items-center gap-4">
                    <div class="flex flex-wrap gap-2">
                        ${project.tags.map(tag => `<span class="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700"><i class="${tag.icon}"></i> ${tag.name}</span>`).join('')}
                    </div>
                    <a href="${project.demoLink}" target="_blank" rel="noopener noreferrer" class="text-sm font-mono font-medium text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
                        View Demo <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>
            </div>
        `;
        projectsContainer.appendChild(itemEl);
    });

    // Dynamic Heatmaps
    const heatmapsContainer = document.getElementById('dynamic-heatmaps-container');
    CODING_HEATMAPS.forEach(profile => {
        const itemEl = document.createElement('div');
        itemEl.className = 'reveal base-card p-5 glow-hover flex flex-col h-full relative overflow-hidden';
        itemEl.innerHTML = `
            <div class="flex justify-between items-center mb-4">
                <div class="flex items-center gap-2">
                    <i class="${profile.icon} text-lg ${profile.iconColor}"></i>
                    <h4 class="font-bold text-slate-900 dark:text-white font-mono text-sm">${profile.name}</h4>
                </div>
                <a href="${profile.link}" target="_blank" rel="noopener noreferrer" class="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hover:text-brand-500 transition-colors">
                    ${profile.handle} <i class="fas fa-external-link-alt ml-1"></i>
                </a>
            </div>
            <div class="flex-grow flex items-center justify-center bg-white rounded-lg p-2 border border-slate-100 dark:border-slate-700/50 overflow-x-auto">
                <img data-src="${profile.img}" alt="${profile.name} Activity" class="lazy-heatmap max-w-full h-auto opacity-0 transition-opacity duration-500 ${profile.minW}" ${profile.fallback}>
            </div>
        `;
        heatmapsContainer.appendChild(itemEl);
    });

    // Dynamic GH Widgets
    const ghWidgetsContainer = document.getElementById('dynamic-gh-widgets-container');
    GITHUB_WIDGETS.forEach(widget => {
        const itemEl = document.createElement('div');
        itemEl.className = 'reveal base-card p-5 glow-hover flex flex-col h-full relative overflow-hidden';
        itemEl.innerHTML = `
            <div class="flex justify-between items-center mb-4">
                <h4 class="font-bold text-slate-900 dark:text-white font-mono text-sm">${widget.title}</h4>
                <a href="${widget.link}" target="_blank" rel="noopener noreferrer" class="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 hover:text-brand-500 transition-colors">View on GitHub <i class="fas fa-external-link-alt ml-1"></i></a>
            </div>
            <div class="flex-grow flex items-center justify-center bg-white rounded-lg p-2 border border-slate-100 dark:border-slate-700/50 overflow-x-auto">
                <img data-src="${widget.img}" alt="${widget.title}" class="lazy-heatmap max-w-full h-auto opacity-0 transition-opacity duration-500">
            </div>
        `;
        ghWidgetsContainer.appendChild(itemEl);
    });

    // Dynamic Team Members
    const teamContainer = document.getElementById('dynamic-team-container');
    TEAM_MEMBERS.forEach(member => {
        const itemEl = document.createElement('div');
        itemEl.className = 'reveal text-center';
        itemEl.innerHTML = `
            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=${member.color}&color=fff&size=128&font-size=0.33&bold=true" alt="${member.name}" class="w-24 h-24 rounded-full mx-auto mb-3 border-4 border-white dark:border-darkcard shadow-lg">
            <h5 class="font-bold text-slate-800 dark:text-slate-100">${member.name}</h5>
            <p class="text-xs text-slate-500 dark:text-slate-400 font-mono">${member.role}</p>
        `;
        teamContainer.appendChild(itemEl);
    });

    // Dynamic Social Profiles
    const socialContainer = document.getElementById('dynamic-social-profiles');
    SOCIAL_LINKS.forEach(profile => {
        const itemEl = document.createElement('a');
        itemEl.href = profile.link;
        itemEl.target = '_blank';
        itemEl.rel = 'noopener noreferrer';
        itemEl.className = `reveal social-link-card group ${profile.wrapperHover}`;
        itemEl.innerHTML = `
            <div class="social-link-icon-wrapper ${profile.iconBgHover}">
                <span class="social-link-icon ${profile.iconTextHover}">${profile.icon}</span>
            </div>
            <div class="flex-grow">
                <h5 class="social-link-name">${profile.name}</h5>
                <p class="social-link-handle">${profile.handle}</p>
            </div>
            <i class="fas fa-arrow-right social-link-arrow"></i>
        `;
        socialContainer.appendChild(itemEl);
    });

    // Lazy loading for heatmaps
    const lazyHeatmaps = document.querySelectorAll('.lazy-heatmap');
    const heatmapObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.onload = () => img.classList.add('opacity-100');
                observer.unobserve(img);
            }
        });
    }, { rootMargin: '0px 0px 100px 0px' });
    lazyHeatmaps.forEach(img => heatmapObserver.observe(img));
});
