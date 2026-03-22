// ==========================================
// PORTFOLIO DYNAMIC DATA CONFIGURATION
// ==========================================
const PORTFOLIO_DATA = {
  skills: [
    {
      title: "Languages",
      icon: "fas fa-code text-brand-500",
      items: ["C++", "Python", "Java", "SQL", "JavaScript"],
    },
    {
      title: "Frameworks & Libraries",
      icon: "fas fa-layer-group text-purple-500",
      items: ["Node.js", "Express.js", "React.js", "FastAPI"],
    },
    {
      title: "Databases",
      icon: "fas fa-database text-pink-500",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      title: "Tools & Platforms",
      icon: "fas fa-toolbox text-blue-500",
      items: ["Git", "Linux", "VS Code", "IntelliJ IDEA"],
    },
    {
      title: "Core Concepts",
      icon: "fas fa-brain text-brand-500",
      items: [
        "Data Structures & Algorithms",
        "OOP",
        "REST APIs",
        "Distributed Systems",
      ],
    },
  ],
  internships: [
    {
      title: "Technical Content Writer",
      company: "GeeksforGeeks",
      date: "Oct 2024 – Feb 2026",
      location: "Remote",
      isActive: true,
      points: [
        "Authored 50+ in-depth technical articles on DSA, OOP, DBMS, OS, and programming concepts, reaching 100K+ readers monthly.",
        "Simplifying complex algorithms into beginner-friendly explanations.",
        "Creating structured, SEO-optimized technical content and ensuring accuracy through code testing.",
        "Collaborating with editorial teams for content refinement.",
      ],
      tags: ["Technical Writing", "Algorithms", "Content Strategy"],
    },
    {
      title: "Blockchain Intern",
      company: "Metacrafters",
      date: "May 2024 – Aug 2024",
      location: "Remote (US)",
      isActive: false,
      points: [
        "Worked on Ethereum and Polygon-based blockchain development projects.",
        "Developed and deployed smart contracts using Solidity, reducing transaction gas costs by 15%.",
        "Implemented blockchain logic, decentralized workflows, and gained Web3 tooling experience.",
      ],
      tags: ["Solidity", "Ethereum", "Smart Contracts", "Web3"],
    },
  ],
  leadership: [
    {
      title: "Secretary (Former President)",
      company: "C SQUARE CLUB",
      date: "Jul 2023 – Present",
      location: "Punjab, India",
      isActive: true,
      description:
        "Leading operations of a 4,000+ member technical community focused on coding, problem-solving, and skill development.",
      points: [
        "Managing strategic planning and execution of technical events.",
        "Organized 10+ coding events and large-scale technical seminars, actively engaging 1000+ students.",
        "Driving participation in technical initiatives and promoting CP culture.",
      ],
      tags: ["Leadership", "Event Management", "Community Building"],
      button: {
        text: "View Full Journey",
        icon: "fas fa-arrow-right",
        onclick: "openModal('cSquareModal')",
      },
    },
    {
      title: "Campus Ambassador",
      company: "Agnirva Space Community",
      date: "Jul 2024 – Present",
      location: "Remote",
      isActive: false,
      points: [
        "Representing Agnirva Space Community at the campus level and promoting innovation-driven initiatives.",
        "Creating awareness about space-tech and engaging students in technical learning programs.",
        "Acting as a liaison between students and the organization.",
      ],
      tags: ["Campus Outreach", "Technical Promotion"],
    },
    {
      title: "Campus Lead",
      company: "Coding Ninjas",
      date: "Dec 2023 – Sep 2024",
      location: "Remote",
      isActive: false,
      points: [
        "Led campus-level initiatives to promote coding education and structured learning programs.",
        "Organized workshops and mentorship sessions, driving a 30% increase in student enrollment in programs.",
        "Promoted DSA-focused learning and built technical community engagement.",
      ],
      tags: ["Student Engagement", "Technical Mentorship"],
    },
  ],
  projects: [
    {
      title: "Personal Portfolio Website",
      icon: "fas fa-laptop-code",
      demoLink: "#",
      points: [
        "Designed and developed a responsive personal portfolio website to showcase projects, coding profiles, and achievements.",
        "Implemented structured sections for skills, certifications, and contact information with a clean and intuitive UI.",
        "Ensured cross-device responsiveness and optimized performance for faster load times.",
      ],
      tags: [
        { name: "HTML", icon: "fab fa-html5 text-orange-500" },
        { name: "CSS", icon: "fab fa-css3-alt text-blue-500" },
        { name: "JavaScript", icon: "fab fa-js text-yellow-400" },
      ],
    },
  ],
};

const CURRENTLY_BUILDING = [
  {
    title: "Backend Architecture",
    icon: "fas fa-server text-3xl text-brand-500 mb-4 block",
    borderClass: "border-t-brand-500",
    tagClasses:
      "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border-brand-200 dark:border-brand-800/50",
    desc: "Designing robust REST APIs and microservices. Because the frontend is just the tip of the iceberg.",
    tags: ["Java", "Spring Boot"],
  },
  {
    title: "System Design",
    icon: "fas fa-network-wired text-3xl text-purple-500 mb-4 block",
    borderClass: "border-t-purple-500",
    tagClasses:
      "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/50",
    desc: "Obsessing over load balancing, caching strategies, and database sharding to build scalable monsters.",
    tags: ["Distributed Systems"],
  },
  {
    title: "Competitive Prog.",
    icon: "fas fa-trophy text-3xl text-pink-500 mb-4 block",
    borderClass: "border-t-pink-500",
    tagClasses:
      "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800/50",
    desc: "Wrestling with Time Limit Exceeded (TLE) errors and optimizing code to run in O(1) time.",
    tags: ["LeetCode", "DSA"],
  },
  {
    title: "Technical Writing",
    icon: "fas fa-pen-fancy text-3xl text-emerald-500 mb-4 block",
    borderClass: "border-t-emerald-500",
    tagClasses:
      "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50",
    desc: "Translating complex backend engineering and algorithmic concepts into plain English.",
    tags: ["GeeksforGeeks", "Articles"],
  },
];

const CODING_HEATMAPS = [
  {
    name: "GitHub",
    handle: "@ProfessorAuggie",
    icon: "fab fa-github",
    iconColor: "text-slate-800 dark:text-white",
    link: "https://github.com/ProfessorAuggie",
    img: "https://ghchart.rshah.org/6366f1/ProfessorAuggie",
    minW: "min-w-[500px]",
    fallback: "",
  },
  {
    name: "LeetCode",
    handle: "@professorauggie",
    icon: "fas fa-code",
    iconColor: "text-[#ffa116]",
    link: "https://leetcode.com/professorauggie/",
    img: "https://leetcard.jacoblin.cool/professorauggie?ext=heatmap",
    minW: "min-w-[500px]",
    fallback: "",
  },
  {
    name: "Codeforces",
    handle: "@profauggie",
    icon: "fas fa-chart-bar",
    iconColor: "text-[#1f8acb] dark:text-[#3b82f6]",
    link: "https://codeforces.com/profile/profauggie",
    img: "https://codeforces-readme-stats.vercel.app/api/graph?username=profauggie&theme=transparent",
    minW: "min-w-[500px]",
    fallback:
      "onerror=\"this.src='https://placehold.co/600x200/1e293b/3b82f6?text=Codeforces+Activity'\"",
  },
  {
    name: "GeeksforGeeks",
    handle: "@professorauggie",
    icon: "fas fa-laptop-code",
    iconColor: "text-[#2f8D46]",
    link: "https://auth.geeksforgeeks.org/user/professorauggie/",
    img: "https://gfgstatscard.vercel.app/professorauggie",
    minW: "min-w-[400px]",
    fallback: "",
  },
];

const GITHUB_WIDGETS = [
  {
    title: "GitHub Stats",
    link: "https://github.com/ProfessorAuggie",
    img: "https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=default",
  },
  {
    title: "GitHub Streak",
    link: "https://github.com/ProfessorAuggie",
    img: "https://streak-stats.demolab.com?user=ProfessorAuggie",
  },
];

const TEAM_MEMBERS = [
  { role: "Vice President", name: "Name Here", color: "8b5cf6" },
  { role: "Event Head", name: "Name Here", color: "8b5cf6" },
  { role: "Tech Lead", name: "Name Here", color: "8b5cf6" },
  { role: "Design Lead", name: "Name Here", color: "8b5cf6" },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    handle: "professorauggie",
    icon: '<i class="fab fa-linkedin text-xl"></i>',
    link: "https://www.linkedin.com/in/professorauggie/",
    wrapperHover: "hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/50",
    iconBgHover: "group-hover:bg-[#0A66C2]/20 group-hover:border-[#0A66C2]/30",
    iconTextHover: "group-hover:text-[#0A66C2]",
  },
  {
    name: "GitHub",
    handle: "ProfessorAuggie",
    icon: '<i class="fab fa-github text-xl"></i>',
    link: "https://github.com/ProfessorAuggie",
    wrapperHover:
      "hover:bg-slate-200 dark:hover:bg-slate-700/80 hover:border-slate-400 dark:hover:border-slate-500",
    iconBgHover:
      "group-hover:bg-slate-200 dark:group-hover:bg-slate-800 group-hover:border-slate-400 dark:group-hover:border-slate-600",
    iconTextHover: "group-hover:text-slate-900 dark:group-hover:text-white",
  },
  {
    name: "LeetCode",
    handle: "professorauggie",
    icon: '<svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835s.513 2.853 1.494 3.835l4.349 4.379c.981.982 2.337 1.494 3.835 1.494s2.853-.513 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/></svg>',
    link: "https://leetcode.com/professorauggie",
    wrapperHover: "hover:bg-[#ffa116]/10 hover:border-[#ffa116]/50",
    iconBgHover: "group-hover:bg-[#ffa116]/20 group-hover:border-[#ffa116]/30",
    iconTextHover: "group-hover:text-[#ffa116]",
  },
  {
    name: "GeeksForGeeks",
    handle: "professorauggie",
    icon: '<i class="fas fa-code text-xl"></i>',
    link: "https://auth.geeksforgeeks.org/user/professorauggie/",
    wrapperHover: "hover:bg-[#2f8D46]/10 hover:border-[#2f8D46]/50",
    iconBgHover: "group-hover:bg-[#2f8D46]/20 group-hover:border-[#2f8D46]/30",
    iconTextHover: "group-hover:text-[#2f8D46]",
  },
  {
    name: "HackerRank",
    handle: "professorauggie",
    icon: '<i class="fab fa-hackerrank text-xl"></i>',
    link: "https://www.hackerrank.com/profile/professorauggie",
    wrapperHover: "hover:bg-[#00EA64]/10 hover:border-[#00EA64]/50",
    iconBgHover: "group-hover:bg-[#00EA64]/20 group-hover:border-[#00EA64]/30",
    iconTextHover: "group-hover:text-[#00EA64]",
  },
  {
    name: "CodeChef",
    handle: "profauggie",
    icon: '<i class="fas fa-utensils text-xl"></i>',
    link: "https://www.codechef.com/users/profauggie",
    wrapperHover: "hover:bg-[#5B4638]/10 hover:border-[#5B4638]/50",
    iconBgHover: "group-hover:bg-[#5B4638]/20 group-hover:border-[#5B4638]/30",
    iconTextHover: "group-hover:text-[#5B4638]",
  },
  {
    name: "HackerEarth",
    handle: "professorauggie",
    icon: '<i class="fas fa-globe text-xl"></i>',
    link: "https://www.hackerearth.com/@professorauggie",
    wrapperHover: "hover:bg-[#323754]/10 hover:border-[#323754]/50",
    iconBgHover: "group-hover:bg-[#323754]/20 group-hover:border-[#323754]/30",
    iconTextHover: "group-hover:text-[#323754]",
  },
  {
    name: "Code360",
    handle: "ProfessorAuggie",
    icon: '<i class="fas fa-user-ninja text-xl"></i>',
    link: "https://www.codingninjas.com/studio/profile/ProfessorAuggie",
    wrapperHover: "hover:bg-[#F05A28]/10 hover:border-[#F05A28]/50",
    iconBgHover: "group-hover:bg-[#F05A28]/20 group-hover:border-[#F05A28]/30",
    iconTextHover: "group-hover:text-[#F05A28]",
  },
  {
    name: "Codolio",
    handle: "ProfessorAuggie",
    icon: '<i class="fas fa-chart-pie text-xl"></i>',
    link: "https://codolio.com/profile/ProfessorAuggie",
    wrapperHover: "hover:bg-[#8B5CF6]/10 hover:border-[#8B5CF6]/50",
    iconBgHover: "group-hover:bg-[#8B5CF6]/20 group-hover:border-[#8B5CF6]/30",
    iconTextHover: "group-hover:text-[#8B5CF6]",
  },
];
