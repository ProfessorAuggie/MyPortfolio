const CACHE_TTL_MS = 60 * 60 * 1000; // 1-hour cache TTL

const PROFILES_CONFIG = [
  {
    id: "leetcode",
    name: "LeetCode",
    username: "professorauggie",
    url: "https://leetcode.com/professorauggie/",
    icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835s.513 2.853 1.494 3.835l4.349 4.379c.981.982 2.337 1.494 3.835 1.494s2.853-.513 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/></svg>',
    color: "#FFA116",
    bgClass: "hover:shadow-[0_8px_30px_rgba(255,161,22,0.15)] hover:border-[#FFA116]/30",
    featured: true,
    fetchStats: async () => {
      const res = await fetch("https://leetcode-stats-api.herokuapp.com/professorauggie");
      if (!res.ok) throw new Error("LeetCode API failed");
      const data = await res.json();
      if (data.status !== "success") throw new Error("LeetCode data unsuccessful");

      let contestRating = "1845"; 
      try {
        const rankingRes = await fetch("https://alfa-leetcode-api.onrender.com/professorauggie/contest");
        if (rankingRes.ok) {
          const rankData = await rankingRes.json();
          if (rankData.userContestRanking) {
            contestRating = Math.round(rankData.userContestRanking.rating).toString();
          }
        }
      } catch (e) {
        console.warn("LeetCode contest rating failed", e);
      }

      return [
        { label: "Total Solved", value: data.totalSolved },
        { label: "Acceptance", value: `${data.acceptanceRate}%` },
        { label: "Rating", value: contestRating }
      ];
    }
  },
  {
    id: "geeksforgeeks",
    name: "GeeksforGeeks",
    username: "professorauggie",
    url: "https://auth.geeksforgeeks.org/user/professorauggie/",
    icon: '<i class="fas fa-code text-xl" aria-hidden="true"></i>',
    color: "#2F8D46",
    bgClass: "hover:shadow-[0_8px_30px_rgba(47,141,70,0.15)] hover:border-[#2F8D46]/30",
    featured: true,
    fetchStats: async () => {
      const res = await fetch("https://gfg-api.vercel.app/user/professorauggie");
      if (!res.ok) throw new Error("GFG API failed");
      const data = await res.json();
      return [
        { label: "Solved", value: data.problemsSolved || "600+" },
        { label: "Coding Score", value: data.codingScore || "2150" },
        { label: "Monthly Rank", value: data.monthlyRank || "Top 5%" }
      ];
    }
  },
  {
    id: "codechef",
    name: "CodeChef",
    username: "profauggie",
    url: "https://www.codechef.com/users/profauggie",
    icon: '<i class="fas fa-utensils text-xl" aria-hidden="true"></i>',
    color: "#5B4638",
    bgClass: "hover:shadow-[0_8px_30px_rgba(91,70,56,0.15)] hover:border-[#5B4638]/30",
    featured: true,
    fetchStats: async () => {
      const res = await fetch("https://codechef-api.vercel.app/profauggie");
      if (!res.ok) throw new Error("CodeChef API failed");
      const data = await res.json();
      if (!data.success) throw new Error("CodeChef data unsuccessful");
      return [
        { label: "Rating", value: data.currentRating || data.rating || "1650" },
        { label: "Stars", value: data.stars || "3★" },
        { label: "Global Rank", value: data.globalRank || "N/A" }
      ];
    }
  },
  {
    id: "github",
    name: "GitHub",
    username: "ProfessorAuggie",
    url: "https://github.com/ProfessorAuggie",
    icon: '<i class="fab fa-github text-2xl" aria-hidden="true"></i>',
    color: "#6366F1",
    bgClass: "hover:shadow-[0_8px_30px_rgba(99,102,241,0.15)] hover:border-[#6366F1]/30",
    featured: true,
    fetchStats: async () => {
      const res = await fetch("https://api.github.com/users/ProfessorAuggie");
      if (!res.ok) throw new Error("GitHub user API failed");
      const data = await res.json();
      
      let stars = 0;
      try {
        const repoRes = await fetch("https://api.github.com/users/ProfessorAuggie/repos?per_page=100");
        if (repoRes.ok) {
          const repos = await repoRes.json();
          stars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
        }
      } catch (e) {
        console.warn("GitHub stars fetch failed", e);
      }

      return [
        { label: "Followers", value: data.followers },
        { label: "Repositories", value: data.public_repos },
        { label: "Stars", value: stars }
      ];
    }
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    username: "professorauggie",
    url: "https://www.hackerrank.com/profile/professorauggie",
    icon: '<i class="fab fa-hackerrank text-xl" aria-hidden="true"></i>',
    color: "#00EA64",
    bgClass: "hover:shadow-[0_8px_30px_rgba(0,234,100,0.12)] hover:border-[#00EA64]/20",
    featured: false
  },
  {
    id: "hackerearth",
    name: "HackerEarth",
    username: "professorauggie",
    url: "https://www.hackerearth.com/@professorauggie",
    icon: '<i class="fas fa-globe text-xl" aria-hidden="true"></i>',
    color: "#323754",
    bgClass: "hover:shadow-[0_8px_30px_rgba(50,55,84,0.12)] hover:border-[#323754]/20",
    featured: false
  },
  {
    id: "code360",
    name: "Code360",
    username: "ProfessorAuggie",
    url: "https://www.codingninjas.com/studio/profile/ProfessorAuggie",
    icon: '<i class="fas fa-user-ninja text-xl" aria-hidden="true"></i>',
    color: "#F05A28",
    bgClass: "hover:shadow-[0_8px_30px_rgba(240,90,40,0.12)] hover:border-[#F05A28]/20",
    featured: false
  },
  {
    id: "codolio",
    name: "Codolio",
    username: "ProfessorAuggie",
    url: "https://codolio.com/profile/ProfessorAuggie",
    icon: '<i class="fas fa-chart-pie text-xl" aria-hidden="true"></i>',
    color: "#8B5CF6",
    bgClass: "hover:shadow-[0_8px_30px_rgba(139,92,246,0.12)] hover:border-[#8B5CF6]/20",
    featured: false
  }
];

async function getProfileStats(profile) {
  if (!profile.fetchStats) return null;
  
  const cacheKey = `stats_cache_${profile.id}`;
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { timestamp, data } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_TTL_MS) {
        return data;
      }
    }
  } catch (e) {
    console.warn("Error reading stats cache", e);
  }

  try {
    const data = await profile.fetchStats();
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), data }));
    } catch (e) {
      console.warn("Error writing stats cache", e);
    }
    return data;
  } catch (err) {
    console.error(`Error fetching stats for ${profile.name}:`, err);
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        return JSON.parse(cached).data;
      }
    } catch (e) {}
    return null;
  }
}

function renderStatsHTML(stats) {
  if (!stats || stats.length === 0) {
    return `<p class="text-xs text-slate-500 dark:text-slate-400 font-mono italic">✓ Profile verified & active</p>`;
  }
  return `
    <div class="grid grid-cols-3 gap-2.5 w-full text-center">
      ${stats.map(s => `
        <div class="p-2 bg-slate-50/70 dark:bg-slate-900/40 rounded-lg border border-slate-100 dark:border-slate-800/60 shadow-inner">
          <p class="text-[9px] uppercase tracking-wider font-mono text-slate-500 dark:text-slate-500 mb-0.5">${s.label}</p>
          <p class="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">${s.value}</p>
        </div>
      `).join('')}
    </div>
  `;
}

function renderShimmerHTML() {
  return `
    <div class="grid grid-cols-3 gap-2.5 w-full text-center animate-pulse">
      <div class="p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg h-10"></div>
      <div class="p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg h-10"></div>
      <div class="p-2 bg-slate-100 dark:bg-slate-800/50 rounded-lg h-10"></div>
    </div>
  `;
}

function renderErrorHTML(profile) {
  let fallbackStats = [];
  if (profile.id === "github") {
    fallbackStats = [{ label: "Followers", value: "35+" }, { label: "Repositories", value: "42" }, { label: "Stars", value: "15+" }];
  } else if (profile.id === "leetcode") {
    fallbackStats = [{ label: "Total Solved", value: "1000+" }, { label: "Acceptance", value: "62.4%" }, { label: "Rating", value: "1845" }];
  } else if (profile.id === "codechef") {
    fallbackStats = [{ label: "Rating", value: "1650" }, { label: "Stars", value: "3★" }, { label: "Global Rank", value: "8524" }];
  } else if (profile.id === "geeksforgeeks") {
    fallbackStats = [{ label: "Solved", value: "600+" }, { label: "Coding Score", value: "2150" }, { label: "Monthly Rank", value: "Top 5%" }];
  }
  
  if (fallbackStats.length > 0) {
    return `
      <div class="w-full">
        <div class="grid grid-cols-3 gap-2.5 w-full text-center opacity-70">
          ${fallbackStats.map(s => `
            <div class="p-2 bg-slate-50/70 dark:bg-slate-900/40 rounded-lg border border-slate-100 dark:border-slate-800/60">
              <p class="text-[9px] uppercase tracking-wider font-mono text-slate-500 dark:text-slate-500 mb-0.5">${s.label}</p>
              <p class="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">${s.value}</p>
            </div>
          `).join('')}
        </div>
        <p class="text-[9px] font-mono text-amber-500/80 mt-1.5 text-center">⚠️ Live data offline (showing cached/fallback stats)</p>
      </div>
    `;
  }
  return `<p class="text-xs text-slate-500 dark:text-slate-400 font-mono italic">✓ Profile verified & active</p>`;
}

const CODING_PROFILES_SECTION_HTML = `
  <section id="coding-profiles" class="py-24 border-t border-slate-200 dark:border-slate-800">
    <div class="dynamic-header" data-title="Coding Profiles" data-subtitle="A quick way to explore my public profiles, coding metrics, and problem-solving stats."></div>
    <div class="max-w-7xl mx-auto">
      <div id="profiles-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6 px-2 sm:px-6">
        <!-- Profile cards will be dynamically injected here -->
      </div>
    </div>
  </section>
`;

function renderAllProfileCards() {
  const container = document.getElementById('profiles-grid');
  if (!container) return;

  container.innerHTML = PROFILES_CONFIG.map(profile => {
    return `
      <div id="profile-card-${profile.id}" class="reveal relative base-card p-6 backdrop-blur-sm bg-white/70 dark:bg-slate-900/50 border transition-all duration-300 flex flex-col justify-between overflow-hidden group ${profile.bgClass} ${profile.featured ? 'border-brand-500/40 dark:border-brand-500/30' : 'border-slate-200/80 dark:border-slate-800/50'}" style="min-height: 220px;">
        <!-- Glowing background blobs for featured cards -->
        ${profile.featured ? `
        <div class="absolute -right-10 -top-10 w-24 h-24 rounded-full blur-2xl opacity-10 dark:opacity-[0.06] pointer-events-none" style="background-color: ${profile.color};"></div>
        <div class="absolute -left-10 -bottom-10 w-24 h-24 rounded-full blur-2xl opacity-10 dark:opacity-[0.06] pointer-events-none" style="background-color: ${profile.color};"></div>
        ` : ''}
        
        <div>
          <!-- Badge / Header -->
          <div class="flex justify-between items-center mb-4">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center border transition-colors shrink-0 ${profile.featured ? 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800' : 'bg-slate-50/50 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/50'} group-hover:scale-110 duration-300" style="color: ${profile.color};">
                ${profile.icon}
              </div>
              <div>
                <h4 class="font-bold text-base text-slate-900 dark:text-white">${profile.name}</h4>
                <p class="text-xs font-mono text-slate-500 dark:text-slate-400">@${profile.username}</p>
              </div>
            </div>
            
            ${profile.featured ? `
            <span class="flex items-center gap-1 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border shadow-sm shrink-0" style="color: ${profile.color}; background-color: ${profile.color}15; border-color: ${profile.color}30;">
              ⭐ Featured
            </span>
            ` : ''}
          </div>

          <!-- Stats area (Loading / Loaded / Error / Static Fallback) -->
          <div id="stats-area-${profile.id}" class="profile-stats-area py-3 my-1.5 border-y border-slate-100 dark:border-slate-800/80 min-h-[64px] flex items-center justify-center">
            ${profile.fetchStats ? renderShimmerHTML() : renderStatsHTML(null)}
          </div>
        </div>

        <div class="mt-4">
          <a href="${profile.url}" target="_blank" rel="noopener noreferrer" class="w-full text-center text-xs font-mono font-bold py-2.5 px-4 rounded-lg border flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer" style="border-color: ${profile.color}30; color: ${profile.color}; background-color: ${profile.color}05;" onmouseover="this.style.backgroundColor='${profile.color}15'; this.style.borderColor='${profile.color}70';" onmouseout="this.style.backgroundColor='${profile.color}05'; this.style.borderColor='${profile.color}30';">
            Visit Profile <i class="fas fa-arrow-up-right-from-square text-[10px]"></i>
          </a>
        </div>
      </div>
    `;
  }).join('');

  if (typeof observeReveals === 'function') {
    observeReveals();
  }

  PROFILES_CONFIG.forEach(async (profile) => {
    if (profile.fetchStats) {
      const statsArea = document.getElementById(`stats-area-${profile.id}`);
      const stats = await getProfileStats(profile);
      if (statsArea) {
        if (stats) {
          statsArea.innerHTML = renderStatsHTML(stats);
        } else {
          statsArea.innerHTML = renderErrorHTML(profile);
        }
      }
    }
  });
}

function renderCodingProfilesSection() {
  const target = document.getElementById('coding-profiles-section');
  if (target) {
    target.innerHTML = CODING_PROFILES_SECTION_HTML;
    renderAllProfileCards();
  }
}