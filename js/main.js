import {
    getGitHubUserData,
    getGitHubRepos,
    getRepoLanguages,
    getRepoCommits
} from './github.js';

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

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
if (typingElement) {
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
    type();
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
revealSections(); // Initial call

// Set current year
const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// Count-up animation
function runCountUp() {
    const countUpElements = document.querySelectorAll('.count-up');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = +el.getAttribute('data-target');
                let current = 0;
                const increment = target / 100;

                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        el.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        el.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(el);
            }
        });
    }, {
        threshold: 0.5
    });

    countUpElements.forEach(el => {
        observer.observe(el);
    });
}

// Recruiter Mode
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
        if (!window.galaxy) {
            initGalaxy();
        }
    }
}


// Modal Logic
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('opacity-100');
        const content = modal.querySelector('.modal-content, #cSquareContent, #resumeContent, #techContent, #globalTerminalContent');
        if (content) {
            content.classList.add('scale-100');
        }
        document.body.style.overflow = 'hidden';
    }, 10);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('opacity-100');
    const content = modal.querySelector('.modal-content, #cSquareContent, #resumeContent, #techContent, #globalTerminalContent');
    if (content) {
        content.classList.remove('scale-100');
    }
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

// Mini Terminal Logic
const terminalInput = document.getElementById('miniTerminal');
const terminalOutput = document.getElementById('terminalOutput');
if (terminalInput) {
    const terminalCommands = {
        'help': 'Available commands: help, about, skills, contact, clear',
        'about': 'Vaibhav Kushwaha: A backend-focused Java Developer and DSA Specialist.',
        'skills': 'Java, DSA, System Design, Backend Development, Competitive Programming.',
        'contact': 'You can reach me at professorauggie@gmail.com',
        'clear': () => {
            if (terminalOutput) terminalOutput.textContent = '';
            return '';
        }
    };

    terminalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            if (command in terminalCommands) {
                const output = typeof terminalCommands[command] === 'function' ? terminalCommands[command]() : terminalCommands[command];
                if (terminalOutput) terminalOutput.textContent = output;
            } else if (command) {
                if (terminalOutput) terminalOutput.textContent = `Command not found: ${command}`;
            } else {
                if (terminalOutput) terminalOutput.textContent = '';
            }
            terminalInput.value = '';
        }
    });
}

// Toast Notification
function showToast(message) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 3000);
}


// GITHUB ANALYTICS
async function initializeGitHubAnalytics() {
    const username = 'ProfessorAuggie';
    const statsContainer = document.getElementById('github-stats-container');
    const langChartCanvas = document.getElementById('language-chart');
    const commitChartCanvas = document.getElementById('commit-chart');

    if (!statsContainer || !langChartCanvas || !commitChartCanvas) {
        console.warn('GitHub analytics containers not found. Skipping initialization.');
        return;
    }

    try {
        const [userData, repos] = await Promise.all([
            getGitHubUserData(username),
            getGitHubRepos(username)
        ]);

        updateGitHubStats(userData, repos.length);

        const languageData = await getRepoLanguages(repos);
        createLanguageChart(languageData, langChartCanvas);

        const commitData = await getRepoCommits(repos);
        createCommitChart(commitData, commitChartCanvas);

    } catch (error) {
        console.error('Failed to initialize GitHub analytics:', error);
        statsContainer.innerHTML = `<p class="text-center text-red-500">Failed to load GitHub stats. Please try again later.</p>`;
    }
}


function updateGitHubStats(userData, repoCount) {
    const statsContainer = document.getElementById('github-stats-container');
    if (!statsContainer || !userData) return;

    const stats = [{
            icon: 'fas fa-book-open',
            value: repoCount,
            label: 'Repositories'
        },
        {
            icon: 'fas fa-star',
            value: userData.public_gists,
            label: 'Public Gists'
        },
        {
            icon: 'fas fa-users',
            value: userData.followers,
            label: 'Followers'
        },
        {
            icon: 'fas fa-user-friends',
            value: userData.following,
            label: 'Following'
        },
    ];

    statsContainer.innerHTML = stats.map(stat => `
        <div class="reveal base-card p-5 glow-hover flex items-center gap-5">
            <div class="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-2xl text-brand-500 border border-slate-200 dark:border-slate-700">
                <i class="${stat.icon}"></i>
            </div>
            <div>
                <p class="text-3xl font-bold text-slate-900 dark:text-white count-up" data-target="${stat.value}">0</p>
                <p class="text-sm text-slate-500 dark:text-slate-400 font-mono">${stat.label}</p>
            </div>
        </div>
    `).join('');

    runCountUp();
}

function createLanguageChart(languageData, canvas) {
    if (!languageData || !canvas) return;

    const labels = Object.keys(languageData);
    const data = Object.values(languageData);

    new Chart(canvas, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#3178c6', '#f1e05a', '#e34c26', '#563d7c', '#438eff',
                    '#b07219', '#2b7489', '#c6538c', '#6e4a7e', '#89e051'
                ],
                borderColor: '#ffffff20',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: document.body.classList.contains('dark') ? '#cbd5e1' : '#475569',
                        font: {
                            family: "'Fira Code', monospace",
                        }
                    }
                },
                title: {
                    display: true,
                    text: 'Top Languages by Code Volume',
                    color: document.body.classList.contains('dark') ? '#f1f5f9' : '#1e293b',
                    font: {
                        size: 16,
                        family: "'Fira Code', monospace",
                        weight: 'bold'
                    }
                }
            }
        }
    });
}

function createCommitChart(commitData, canvas) {
    if (!commitData || !canvas) return;

    const labels = commitData.map(d => d.date);
    const data = commitData.map(d => d.count);

    new Chart(canvas, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Commits per Day (Last 90 Days)',
                data: data,
                fill: true,
                backgroundColor: 'rgba(79, 70, 229, 0.2)',
                borderColor: 'rgba(79, 70, 229, 1)',
                tension: 0.3,
                pointBackgroundColor: 'rgba(79, 70, 229, 1)',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: document.body.classList.contains('dark') ? '#94a3b8' : '#64748b',
                    }
                },
                x: {
                    ticks: {
                        color: document.body.classList.contains('dark') ? '#94a3b8' : '#64748b',
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Commit Activity',
                    color: document.body.classList.contains('dark') ? '#f1f5f9' : '#1e293b',
                    font: {
                        size: 16,
                        family: "'Fira Code', monospace",
                        weight: 'bold'
                    }
                }
            }
        }
    });
}


// DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    updateRecruiterMode();

    const recruiterToggleBtn = document.getElementById('recruiterToggleBtn');
    if (recruiterToggleBtn) {
        recruiterToggleBtn.addEventListener('click', toggleRecruiterMode);
    }
    const recruiterToggleBtnMobile = document.querySelector('.mobile-link[onclick*="toggleRecruiterMode"]');
    if (recruiterToggleBtnMobile) {
        recruiterToggleBtnMobile.addEventListener('click', (e) => {
            e.preventDefault();
            toggleRecruiterMode();
        });
    }

    // Dynamic content loading from data/data.js
    const skillsContainer = document.getElementById('dynamic-skills-container');
    if (skillsContainer && typeof PORTFOLIO_DATA !== 'undefined') {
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
    }

    const buildingContainer = document.getElementById('dynamic-building-container');
    if (buildingContainer && typeof CURRENTLY_BUILDING !== 'undefined') {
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
    }

    const internshipsContainer = document.getElementById('dynamic-internships-container');
    if (internshipsContainer && typeof PORTFOLIO_DATA !== 'undefined') {
        PORTFOLIO_DATA.internships.forEach((internship) => {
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
    }

    const leadershipContainer = document.getElementById('dynamic-leadership-container');
    if (leadershipContainer && typeof PORTFOLIO_DATA !== 'undefined') {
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
    }

    const projectsContainer = document.getElementById('dynamic-projects-container');
    if (projectsContainer && typeof PORTFOLIO_DATA !== 'undefined') {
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
    }

    const heatmapsContainer = document.getElementById('dynamic-heatmaps-container');
    if (heatmapsContainer && typeof CODING_HEATMAPS !== 'undefined') {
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
    }

    const teamContainer = document.getElementById('dynamic-team-container');
    if (teamContainer && typeof TEAM_MEMBERS !== 'undefined') {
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
    }

    const socialContainer = document.getElementById('dynamic-social-profiles');
    if (socialContainer && typeof SOCIAL_LINKS !== 'undefined') {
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
    }

    // Lazy loading for heatmaps
    const lazyHeatmaps = document.querySelectorAll('.lazy-heatmap');
    if (lazyHeatmaps.length > 0) {
        const heatmapObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.onload = () => img.classList.add('opacity-100');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '0px 0px 100px 0px'
        });
        lazyHeatmaps.forEach(img => heatmapObserver.observe(img));
    }


    // Initialize GitHub Analytics
    initializeGitHubAnalytics();
});

// Global keydown listener for Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            if (!modal.classList.contains('hidden')) {
                closeModal(modal.id);
            }
        });
        const globalTerminal = document.getElementById('globalTerminal');
        if (globalTerminal && !globalTerminal.classList.contains('hidden')) {
            toggleGlobalTerminal();
        }
    }
});

// Global click listener for modal backdrop
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal(modal.id);
        }
    });
});

// Make functions globally available if they are called from HTML attributes
window.openModal = openModal;
window.closeModal = closeModal;
window.toggleRecruiterMode = toggleRecruiterMode;

