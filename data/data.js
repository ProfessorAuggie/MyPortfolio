window.PORTFOLIO_DATA = {
  stats: [
    { label: "DSA Problems Solved", value: "1000+" },
    { label: "Tech Events Led", value: "10+" },
    { label: "Community Reach", value: "4000+" },
  ],
  projects: [
    {
      title: "Portfolio Architecture",
      description:
        "Single-page personal portfolio with data-driven sections and smooth animations.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "DSA Toolkit",
      description:
        "A collection of reusable data structures and patterns for rapid interview prep.",
      tags: ["Java", "Algorithms", "Problem Solving"],
    },
    {
      title: "Event Management Workflow",
      description: "Operational framework used to plan and run coding events at scale.",
      tags: ["Leadership", "Planning", "Execution"],
    },
  ],
  experience: [
    {
      role: "Technical Content Writer",
      org: "GeeksforGeeks",
      period: "2024 - 2026",
      summary:
        "Published technical content on DSA and backend concepts for a broad learner audience.",
    },
    {
      role: "Secretary / Former President",
      org: "C Square Club",
      period: "2023 - Present",
      summary:
        "Led technical community initiatives and managed event strategy for large student cohorts.",
    },
    {
      role: "Blockchain Intern",
      org: "Metacrafters",
      period: "2024",
      summary: "Built Solidity-based contract modules and explored Web3 engineering practices.",
    },
  ],
  bugGames: [
    {
      id: "sum-two-numbers",
      title: "Fix Sum Function",
      prompt: "The function should return the sum of two numbers.",
      functionName: "add",
      starterCode: [
        "function add(a, b) {",
        "  // Bug: wrong operator",
        "  return a - b;",
        "}",
      ].join("\n"),
      tests: [
        { args: [2, 3], expected: 5 },
        { args: [-1, 4], expected: 3 },
        { args: [0, 0], expected: 0 },
      ],
    },
    {
      id: "palindrome-check",
      title: "Fix Palindrome Checker",
      prompt:
        "The function should return true only when the input reads the same forward and backward.",
      functionName: "isPalindrome",
      starterCode: [
        "function isPalindrome(text) {",
        "  const clean = text.toLowerCase();",
        '  const reversed = clean.split("").reverse().join("");',
        "  // Bug: strict mismatch with intended behavior",
        "  return clean !== reversed;",
        "}",
      ].join("\n"),
      tests: [
        { args: ["level"], expected: true },
        { args: ["backend"], expected: false },
        { args: ["Racecar"], expected: true },
      ],
    },
    {
      id: "max-value",
      title: "Fix Max Finder",
      prompt: "The function should return the largest value in an array.",
      functionName: "findMax",
      starterCode: [
        "function findMax(values) {",
        "  let current = values[0];",
        "",
        "  for (let i = 1; i < values.length; i += 1) {",
        "    // Bug: picks smaller values",
        "    if (values[i] < current) {",
        "      current = values[i];",
        "    }",
        "  }",
        "",
        "  return current;",
        "}",
      ].join("\n"),
      tests: [
        { args: [[3, 9, 1, 4]], expected: 9 },
        { args: [[-3, -9, -1]], expected: -1 },
        { args: [[7]], expected: 7 },
      ],
    },
    {
      id: "async-label",
      title: "Fix Async Label Resolver",
      prompt:
        "The function should resolve the label from an async source and return it in uppercase.",
      functionName: "getServerLabel",
      starterCode: [
        "async function getServerLabel(record) {",
        "  const label = Promise.resolve(record.label);",
        "  // Bug: label is still a Promise here",
        "  return label.toUpperCase();",
        "}",
      ].join("\n"),
      tests: [
        { args: [{ label: "ok" }], expected: "OK" },
        { args: [{ label: "healthy" }], expected: "HEALTHY" },
        { args: [{ label: "cache-hit" }], expected: "CACHE-HIT" },
      ],
    },
    {
      id: "immutable-update",
      title: "Fix Immutable Update",
      prompt:
        "Return a new profile object with the new skill, without mutating the original input object.",
      functionName: "addSkill",
      starterCode: [
        "function addSkill(profile, newSkill) {",
        "  // Bug: mutates the input object",
        "  profile.skills.push(newSkill);",
        "  return profile;",
        "}",
      ].join("\n"),
      tests: [
        {
          args: [{ name: "Vaibhav", skills: ["Java"] }, "Node.js"],
          expected: { name: "Vaibhav", skills: ["Java", "Node.js"] },
          noMutation: true,
        },
        {
          args: [{ name: "Auggie", skills: ["DSA", "System Design"] }, "Docker"],
          expected: { name: "Auggie", skills: ["DSA", "System Design", "Docker"] },
          noMutation: true,
        },
      ],
    },
  ],
};
