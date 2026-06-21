export interface SkillCategory {
  title: string;
  icon: string;
  items: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  date: string;
  location: string;
  isActive: boolean;
  description?: string;
  points: string[];
  tags: string[];
  button?: {
    text: string;
    icon: string;
    onclick: string;
  };
  roles?: {
    title: string;
    date: string;
    description?: string;
    points: string[];
  }[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  link?: string;
  type: "recommendation" | "appreciation" | "participation" | "credential";
}

export interface ProjectTag {
  name: string;
  icon: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  challenges: string;
  outcome: string;
  keyFeatures: string[];
}

export interface ProjectItem {
  title: string;
  icon: string;
  demoLink?: string;
  sourceLink?: string;
  points: string[];
  tags: ProjectTag[];
  caseStudy: CaseStudy;
  image?: string;
  customIcon?: string;
}

export interface CodingProfile {
  id: string;
  name: string;
  username: string;
  url: string;
  icon: string;
  color: string;
  featured: boolean;
}

export interface TeamMember {
  role: string;
  name: string;
  color: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  icon: string;
  link: string;
  wrapperHover: string;
  iconBgHover: string;
  iconTextHover: string;
}

export interface CurrentlyBuildingItem {
  title: string;
  icon: string;
  borderClass: string;
  tagClasses: string;
  desc: string;
  tags: string[];
}

export const BIO = [
  "Hi! I am Vaibhav Kushwaha. I speak code and my blood group is C++. I fell in love with computers when I first pressed a key on the keyboard in 2006. Since then, I have been on a mission to turn caffeine into software. I have worked on multiple Computer Science projects and applications involving C++, C# and Java. I am deeply interested in Artificial Intelligence, Quantum Computing, and one day building my own version of JARVIS—hopefully with fewer bugs than Tony Stark had.",
  "I had completed my college and now want to apply my knowledge to real-world projects and innovations. I have a dream where one day disabled or illiterate people in my neighborhood will be able to use computers using only their voice and simple random commands. Why my neighborhood first? Because changing the world sounds great, but every big revolution starts with fixing a small problem close to home.",
  "I am looking forward to exploring the world of Computer Science and creating miracles through technology. Whether it's AI, Quantum Computing, scalable systems, or futuristic assistants, I love solving problems that make people say, \"Wait, that's actually possible?\"",
  "I know many people share an interest in Artificial Intelligence and emerging technologies, and I can’t wait to collaborate, learn, build, and occasionally argue about tabs versus spaces.",
  "Thank you for giving your precious time to read this. Have a nice day! 🚀"
];

// ─── Real stats — single source of truth (updated June 2026, sourced from Codolio) ──
export const STATS = {
  totalQuestions:     2482,  // All questions solved across all platforms
  totalActiveDays:    1025,  // Active coding days across all platforms
  totalContests:        11,  // Contests participated in
  totalAwards:          78,  // Awards / badges earned
  dsaEasy:             732,  // Easy DSA problems solved
  dsaMedium:          1141,  // Medium DSA problems solved
  dsaHard:             306,  // Hard DSA problems solved
  dsaTotal:           2179,  // Total DSA problems (Easy + Medium + Hard)
  leetcodeRating:     1510,  // Current LeetCode rating
  leetcodeMaxRating:  1663,  // All-time peak LeetCode rating
  codeStudioRating:   1924,  // Code360 rating
  cpTotal:             210,  // Competitive programming problems solved
  profileViews:         15,  // Codolio profile views
  commitCounts:       1323,  // GitHub commits (fallback if live API fails)
  totalContributions: 1471,  // GitHub total contributions (fallback)
  githubActiveDays:    304,  // GitHub active days (fallback)
};

export const EDUCATION = [

  {
    degree: "B.E. Computer Science & Engineering",
    institution: "Chandigarh University, Mohali",
    date: "Aug 2022 — June 2026",
    color: "#6366f1",
    isActive: false
  },
  {
    degree: "High School (CISCE)",
    institution: "B.P.S. Public School, Etah",
    date: "Apr 2017 — Jul 2020",
    color: "#94a3b8",
    isActive: false,
    details: [
      { label: "Class XII", date: "Apr 2019 — Jul 2020" },
      { label: "Class X", date: "Apr 2017 — May 2018" }
    ]
  }
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Letter of Recommendation",
    issuer: "C Square Club Director",
    date: "Jun 2026",
    link: "#",
    type: "recommendation"
  },
  {
    title: "Appreciation Letter: Squid Game Coding Geeks Hack",
    issuer: "Chandigarh University",
    date: "Oct 2025",
    link: "#",
    type: "appreciation"
  },
  {
    title: "Event Organizing Appreciation Certificate",
    issuer: "C Square Club",
    date: "Mar 2025",
    link: "#",
    type: "participation"
  },
  {
    title: "CUNIFz Tech Conference Organizer Appreciation",
    issuer: "Agnirva Space Community",
    date: "Feb 2025",
    link: "#",
    type: "appreciation"
  }
];

export const ROLES = [
  "Java Developer | Spring Boot Expert",
  "DSA Problem Solver (2179+)",
  "System Design Architect",
  "Technical Content Writer",
  "Community Builder (4000+ members)",
  "Competitive Programmer",
  "Distributed Systems Enthusiast",
  "Building code that scales and lasts"
];

export const QUOTES = [
  "Code is poetry written for machines and humans alike.",
  "The best code is code that others can understand.",
  "Make it work, make it right, make it fast.",
  "A distributed system is a system where I can't even talk to my neighbor without sending a message.",
  "Premature optimization is the root of all evil.",
  "Clean code always looks like it was written by someone who cares.",
  "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
  "Testing leads to failure, and failure leads to understanding."
];

export const SKILLS: SkillCategory[] = [
  { title: "Languages", icon: "Code", items: ["Java", "C++", "C#", "Python", "JavaScript", "TypeScript", "SQL", "Solidity"] },
  { title: "Frameworks & Libraries", icon: "Layers", items: ["Spring Boot", "Spring Data JPA", "Node.js", "Express.js", "React.js", "Next.js", "FastAPI"] },
  { title: "Databases", icon: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { title: "Tools & Platforms", icon: "Toolbox", items: ["Git", "Docker", "AWS", "Linux", "IntelliJ IDEA", "Postman", "Vercel"] },
  { title: "Expertise", icon: "Brain", items: ["System Design", "DSA & Algorithms", "OOP Design Patterns", "RESTful APIs", "Distributed Systems", "Blockchain (Web3)"] }
];

export const INTERNSHIPS: ExperienceItem[] = [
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
      "Collaborating with editorial teams for content refinement."
    ],
    tags: ["Technical Writing", "Algorithms", "Content Strategy"]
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
      "Implemented blockchain logic, decentralized workflows, and gained Web3 tooling experience."
    ],
    tags: ["Solidity", "Ethereum", "Smart Contracts", "Web3"]
  }
];

export const LEADERSHIP: ExperienceItem[] = [
  {
    title: "Campus Lead",
    company: "HackerRank",
    date: "Feb 2026 – Present",
    location: "Remote",
    isActive: true,
    points: [
      "Elected as the supreme campus representative to recruit innocent minds into the cult of competitive programming.",
      "Organized coding contests where the prize was bragging rights and a sudden realization that edge cases exist to ruin your day.",
      "Served as a liaison between HackerRank and the student community, translating between platform metrics and human panic during live rounds."
    ],
    tags: ["Competitive Programming", "Campus Outreach", "Event Coordination"]
  },
  {
    title: "Secretary & President",
    company: "C SQUARE CLUB",
    date: "Aug 2023 – June 2026",
    location: "Punjab, India (On-site)",
    isActive: true,
    points: [],
    tags: ["Leadership", "Event Management", "Community Building"],
    button: { text: "View Full Journey", icon: "ArrowRight", onclick: "openModal" },
    roles: [
      {
        title: "Secretary",
        date: "Jul 2024 – June 2026",
        points: [
          "Maintained order in a chaotic universe of 4,000+ coders, ensuring event loops ran smoother than O(1) operations.",
          "Choreographed technical workshops and programming competitions for the massive student body.",
          "Coordinated cross-functional teams to execute learning programs, translating 'I don't know what I'm doing' into actual code delivery."
        ]
      },
      {
        title: "President",
        date: "Aug 2023 – Jun 2024",
        points: [
          "Commanded the strategic mothership of the club, directing our trajectory toward ultimate coding domination.",
          "Supervised high-stakes coding wars and community-driven learning programs, making Data Structures sound less like a threat.",
          "Mentored peers in complex DSA topics, proving that binary trees are not as scary as actual gardening."
        ]
      }
    ]
  },
  {
    title: "Campus Ambassador",
    company: "Agnirva Space Community",
    date: "Jul 2024 – June 2026",
    location: "Remote",
    isActive: false,
    points: [
      "Represented Agnirva Space Community on campus while somehow also promoting Coding Ninjas (multitasking level: Ninja Astronaut 🚀🥷).",
      "Created awareness about space-tech, convincing students that rocket science is just C++ with extra gravity.",
      "Acted as a liaison between students and the organization, launching technical learning programs into orbit."
    ],
    tags: ["Campus Outreach", "Technical Promotion", "Space-Tech"]
  },
  {
    title: "Campus Lead",
    company: "Coding Ninjas",
    date: "Dec 2023 – Sep 2024",
    location: "Remote",
    isActive: false,
    points: [
      "Built a local army of coding ninjas, converting rookie coders into stealthy problem solvers.",
      "Organized bootcamps and workshops, resulting in a 30% increase in students choosing arrays over video games.",
      "Advocated for DSA-focused learning, reminding everyone that nested loops are sometimes okay (but not really)."
    ],
    tags: ["Student Engagement", "Technical Mentorship", "Community Growth"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "AlgoNerve: Interactive Algorithm Visualizer",
    icon: "Workflow",
    demoLink: "https://algonerve.vercel.app/",
    sourceLink: "https://github.com/ProfessorAuggie/AlgoNerve",
    image: "/assets/images/algonerve.png",
    customIcon: "/assets/images/algonerve-logo.svg",
    points: [
      "Interactive visualizer for graphs, trees, sorting, recursion, and dynamic programming with step-by-step algorithm execution.",
      "Built a reusable execution engine supporting playback, pause, rewind, and code synchronization.",
      "Lightweight, accessible UI with keyboard navigation, narration controls, and responsive visualizations."
    ],
    tags: [
      { name: "React", icon: "Cpu" },
      { name: "TypeScript", icon: "Code" },
      { name: "D3.js", icon: "LineChart" },
      { name: "Accessibility", icon: "Eye" }
    ],
    caseStudy: {
      problem: "Traditional text explanations fail to clearly explain recursive stack traces, dynamic programming transitions, and graph traversal states.",
      solution: "Created an interactive graphical visualizer rendering step-by-step transitions of stack frames, state changes, and graph node visits.",
      challenges: "Designing a reusable execution engine that synchronizes code execution state backward and forward dynamically without rendering lag.",
      outcome: "Empowers students and developers to understand complex algorithms through visual execution and interactive learning.",
      keyFeatures: ["Playback, pause & rewind engine", "Synchronized code execution", "Narration & keyboard controls", "Responsive D3.js visuals"]
    }
  },
  {
    title: "Personal Portfolio Website",
    icon: "Laptop",
    demoLink: "https://professor-auggie.vercel.app/",
    points: [
      "Built a responsive portfolio with dynamic content rendering and optimized hero imagery.",
      "Added dark and light themes, smooth motion, and modal-based project details for a cleaner browsing experience.",
      "Organized the site around GitHub, LeetCode, Codeforces, and GeeksforGeeks profiles without extra clutter."
    ],
    tags: [
      { name: "React", icon: "Cpu" },
      { name: "Next.js 15", icon: "Layers" },
      { name: "Tailwind CSS", icon: "Palette" },
      { name: "TypeScript", icon: "Code" }
    ],
    caseStudy: {
      problem: "Static portfolio sites often look generic, lack interactive features to engage recruiters, and require manually rebuilding code for stats updates.",
      solution: "Redesigned as an interactive Next.js 15 app router application with high-performance glassmorphism, an executable CLI mini-terminal, and automated dashboard statistics.",
      challenges: "Mitigating GitHub rate-limiting for unauthenticated visitor traffic and providing smooth page routing transitions.",
      outcome: "An elite, responsive developer dashboard loading in under 1 second with a 100/100 Lighthouse performance index, featuring dynamic caching of live coding APIs.",
      keyFeatures: ["Interactive CLI Terminal", "Theme-synced GitHub Trophies", "Recruiter mode filter toggle", "Sub-second load speed"]
    }
  },
  {
    title: "ScaleCache: Distributed Cache Service",
    icon: "Database",
    demoLink: "",
    sourceLink: "https://github.com/ProfessorAuggie/ScaleCache",
    points: [
      "Designed a consistent-hashed distributed cache with pluggable eviction policies and replication for high availability.",
      "Benchmarked throughput with a 4-node cluster achieving 120k ops/sec with <10ms P95 latency.",
      "Implemented role-based metrics and monitoring hooks (Prometheus) for production observability."
    ],
    tags: [
      { name: "Java", icon: "Code" },
      { name: "Spring Boot", icon: "Layers" },
      { name: "Redis", icon: "Database" },
      { name: "Prometheus", icon: "Activity" }
    ],
    caseStudy: {
      problem: "Standard monolithic caches do not scale horizontally, introducing a single point of failure and bottlenecking high-throughput microservices.",
      solution: "Engineered a peer-to-peer distributed cache utilizing consistent hashing to partition keys across dynamic nodes with minimal redistribution overhead.",
      challenges: "Ensuring cache consistency and replication state across nodes during network partitions or node failures.",
      outcome: "Achieved seamless horizontal scaling and high availability. Eviction policies (LRU, LFU) are pluggable, maintaining <10ms P95 latency under high-load benchmarks.",
      keyFeatures: ["Consistent hashing ring", "Active node-to-node replication", "LRU/LFU pluggable caching strategies", "Prometheus exporter integrations"]
    }
  },
  {
    title: "EventStream: Real-time Event Processor",
    icon: "Activity",
    demoLink: "",
    sourceLink: "https://github.com/ProfessorAuggie/EventStream",
    points: [
      "Built an at-least-once event processing pipeline using Kafka and idempotent consumers to handle spikes gracefully.",
      "Created a modular pipeline with pluggable sinks (Postgres, ES) and exactly-once semantics for critical flows.",
      "Reduced end-to-end processing time by 40% through batching and async IO improvements."
    ],
    tags: [
      { name: "Kafka", icon: "GitBranch" },
      { name: "Java", icon: "Code" },
      { name: "Postgres", icon: "Database" },
      { name: "Elasticsearch", icon: "Search" }
    ],
    caseStudy: {
      problem: "Unstructured data ingestion pipelines experience high latency and message duplication under burst network traffic, leading to data loss.",
      solution: "Developed an asynchronous pipeline backed by Apache Kafka, deploying consumer groups executing partition-aligned batch ingestion.",
      challenges: "Ensuring exactly-once message processing semantics without sacrificing pipeline ingestion throughput.",
      outcome: "Processed millions of event records smoothly, cutting latency by 40% using async IO operations, batch commits, and deduplication tables.",
      keyFeatures: ["At-least-once consumer design", "Multi-sink streaming adapters", "Batched async IO writers", "Backpressure handling mechanisms"]
    }
  }
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    id: "leetcode",
    name: "LeetCode",
    username: "professorauggie",
    url: "https://leetcode.com/professorauggie/",
    icon: "leetcode",
    color: "#FFA116",
    featured: true
  },
  {
    id: "geeksforgeeks",
    name: "GeeksforGeeks",
    username: "professorauggie",
    url: "https://auth.geeksforgeeks.org/user/professorauggie/",
    icon: "gfg",
    color: "#2F8D46",
    featured: true
  },
  {
    id: "codechef",
    name: "CodeChef",
    username: "profauggie",
    url: "https://www.codechef.com/users/profauggie",
    icon: "codechef",
    color: "#5B4638",
    featured: true
  },
  {
    id: "github",
    name: "GitHub",
    username: "ProfessorAuggie",
    url: "https://github.com/ProfessorAuggie",
    icon: "github",
    color: "#6366F1",
    featured: true
  },
  {
    id: "codeforces",
    name: "Codeforces",
    username: "profauggie",
    url: "https://codeforces.com/profile/profauggie",
    icon: "codeforces",
    color: "#1F8ACB",
    featured: false
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    username: "professorauggie",
    url: "https://www.hackerrank.com/profile/professorauggie",
    icon: "hackerrank",
    color: "#00EA64",
    featured: false
  },
  {
    id: "hackerearth",
    name: "HackerEarth",
    username: "professorauggie",
    url: "https://www.hackerearth.com/@professorauggie",
    icon: "hackerearth",
    color: "#323754",
    featured: false
  },
  {
    id: "code360",
    name: "Code360",
    username: "ProfessorAuggie",
    url: "https://www.codingninjas.com/studio/profile/ProfessorAuggie",
    icon: "code360",
    color: "#F05A28",
    featured: false
  },
  {
    id: "codolio",
    name: "Codolio",
    username: "ProfessorAuggie",
    url: "https://codolio.com/profile/ProfessorAuggie",
    icon: "codolio",
    color: "#8B5CF6",
    featured: false
  }
];

export const CURRENTLY_BUILDING: CurrentlyBuildingItem[] = [
  {
    title: "API Architecture",
    icon: "Server",
    borderClass: "border-t-brand-500",
    tagClasses: "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 border-brand-200 dark:border-brand-800/50",
    desc: "Designing robust application flows and clean service boundaries for real-world products.",
    tags: ["Java", "Spring Boot"]
  },
  {
    title: "System Design",
    icon: "Network",
    borderClass: "border-t-purple-500",
    tagClasses: "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/50",
    desc: "Obsessing over load balancing, caching strategies, and scaling patterns to build resilient software.",
    tags: ["Distributed Systems"]
  },
  {
    title: "Competitive Prog.",
    icon: "Trophy",
    borderClass: "border-t-pink-500",
    tagClasses: "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800/50",
    desc: "Wrestling with Time Limit Exceeded (TLE) errors and optimizing code to run efficiently.",
    tags: ["LeetCode", "DSA"]
  },
  {
    title: "Technical Writing",
    icon: "Edit3",
    borderClass: "border-t-emerald-500",
    tagClasses: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50",
    desc: "Translating complex engineering and algorithmic concepts into plain English.",
    tags: ["GeeksforGeeks", "Articles"]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  { role: "Joint Secretary", name: "Aditya Khurana", color: "8b5cf6" },
  { role: "Joint Secretary", name: "Sujal Kumar", color: "8b5cf6" },
  { role: "Joint Secretary", name: "Rajeshwari Pradhan", color: "8b5cf6" },
  { role: "Joint Secretary", name: "Nabeel Akhter", color: "8b5cf6" },
  { role: "Anchor", name: "Aishwarya", color: "8b5cf6" },
  { role: "Anchor", name: "Avleen Kaur", color: "8b5cf6" },
  { role: "Community Head", name: "Rahul Sharma", color: "8b5cf6" },
  { role: "Community Head", name: "Shagun Rana", color: "8b5cf6" },
  { role: "Content Creator", name: "Paras Aggarwal", color: "8b5cf6" },
  { role: "Department Student Representative", name: "Udhav Mittal", color: "8b5cf6" },
  { role: "Discipline Head", name: "Ujjwal Kumar", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Anmol Singh", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Priyanka", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Shiv Kumar Verma", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Gautam Das", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Parit Rajput", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Abhishek Sharma", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Ashish Pathak", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Kushal", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Shubham Thakur", color: "8b5cf6" },
  { role: "Discipline Coordinator", name: "Uday Thakur", color: "8b5cf6" },
  { role: "Designing Head", name: "Tamanna", color: "8b5cf6" },
  { role: "Designer", name: "Manyata", color: "8b5cf6" },
  { role: "Designer", name: "Ragini Sharma", color: "8b5cf6" },
  { role: "Designer", name: "Yash Dhiman", color: "8b5cf6" },
  { role: "Head Developer", name: "Siddharth Gautam", color: "8b5cf6" },
  { role: "DSA/CP Resource Person", name: "Harsha", color: "8b5cf6" },
  { role: "DSA/CP Resource Person", name: "Krish Sangwan", color: "8b5cf6" },
  { role: "DSA/CP Resource Person", name: "Pulkit", color: "8b5cf6" },
  { role: "DSA/CP Resource Person", name: "Shashi Kumar", color: "8b5cf6" },
  { role: "DSA/CP Resource Person", name: "Yogit Malethia", color: "8b5cf6" },
  { role: "Event Planner", name: "Diksha", color: "8b5cf6" },
  { role: "Event Manager", name: "Priyanshu", color: "8b5cf6" },
  { role: "Event Manager", name: "Raja Siddhartha AR", color: "8b5cf6" },
  { role: "Finance Coordinator & Outreach", name: "Natasha Pandey", color: "8b5cf6" },
  { role: "Head of Management", name: "Shivam Singh", color: "8b5cf6" },
  { role: "Head of Operations", name: "Vansh Sharma", color: "8b5cf6" },
  { role: "Club Operations Coordinator", name: "Ravleen Kaur", color: "8b5cf6" },
  { role: "Media Head", name: "Lovish", color: "8b5cf6" },
  { role: "Media & Discipline Coordinator", name: "Vaibhav Sheoran", color: "8b5cf6" },
  { role: "Media Coordinator", name: "Abhishek Mishra", color: "8b5cf6" },
  { role: "Outreach Coordinator", name: "Anukul", color: "8b5cf6" },
  { role: "Outreach Coordinator", name: "Ashisraj Nayak", color: "8b5cf6" },
  { role: "Outreach Coordinator", name: "Devishi Agarwal", color: "8b5cf6" },
  { role: "Promotion Head", name: "Shruti Kashyap", color: "8b5cf6" },
  { role: "Registration Head", name: "Abhishek Kumar Pandey", color: "8b5cf6" },
  { role: "Registration Coordinator", name: "Ratnesh", color: "8b5cf6" },
  { role: "Student Mentor", name: "Ms. Shruti", color: "8b5cf6" },
  { role: "Student Coordinator Head", name: "Ayush Mishra", color: "8b5cf6" },
  { role: "Student Coordinator", name: "Aashna Goyal", color: "8b5cf6" },
  { role: "Student Coordinator", name: "Karan Juneja", color: "8b5cf6" },
  { role: "Technical Head", name: "Agam Sharma", color: "8b5cf6" },
  { role: "Treasurer", name: "Panchraj Singh Parihar", color: "8b5cf6" },
  { role: "Web Development Resource Person", name: "Kamalpreet Singh", color: "8b5cf6" },
  { role: "Delegate", name: "Lakshay Gupta", color: "8b5cf6" },
  { role: "Delegate", name: "Manjot", color: "8b5cf6" },
  { role: "Delegate", name: "Pratik Kumar", color: "8b5cf6" },
  { role: "Delegate", name: "Abhishek Yadav", color: "8b5cf6" },
  { role: "Delegate", name: "Krishna", color: "8b5cf6" },
  { role: "Delegate", name: "Roshan", color: "8b5cf6" },
  { role: "Delegate", name: "Mehak", color: "8b5cf6" },
  { role: "Delegate", name: "Sumatra", color: "8b5cf6" },
  { role: "Delegate", name: "Tanesha", color: "8b5cf6" },
  { role: "Delegate", name: "Himanshu Gupta", color: "8b5cf6" }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "LinkedIn", handle: "professorauggie", icon: "Linkedin", link: "https://www.linkedin.com/in/professorauggie/", wrapperHover: "hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]/50", iconBgHover: "group-hover:bg-[#0A66C2]/20 group-hover:border-[#0A66C2]/30", iconTextHover: "group-hover:text-[#0A66C2]" },
  { name: "GitHub", handle: "ProfessorAuggie", icon: "Github", link: "https://github.com/ProfessorAuggie", wrapperHover: "hover:bg-slate-200 dark:hover:bg-slate-700/80 hover:border-slate-400 dark:hover:border-slate-500", iconBgHover: "group-hover:bg-slate-200 dark:group-hover:bg-slate-800 group-hover:border-slate-400 dark:group-hover:border-slate-600", iconTextHover: "group-hover:text-slate-900 dark:group-hover:text-white" }
];

