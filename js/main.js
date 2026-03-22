(function () {
  const data = window.PORTFOLIO_DATA;

  const statsRoot = document.getElementById("stats");
  const projectsRoot = document.getElementById("projects-grid");
  const backendRoot = document.getElementById("backend-grid");
  const timelineRoot = document.getElementById("timeline");
  const hiringList = document.getElementById("hiring-list");
  const bugGames = Array.isArray(data.bugGames) ? data.bugGames : [];

  const bugGameList = document.getElementById("bug-game-list");
  const bugGameTitle = document.getElementById("bug-game-title");
  const bugGamePrompt = document.getElementById("bug-game-prompt");
  const bugCode = document.getElementById("bug-code");
  const bugRun = document.getElementById("bug-run");
  const bugReset = document.getElementById("bug-reset");
  const bugResult = document.getElementById("bug-result");
  const bugTestResults = document.getElementById("bug-test-results");
  const terminalOutput = document.getElementById("terminal-output");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");

  if (statsRoot) {
    statsRoot.innerHTML = data.stats
      .map(
        (item) =>
          '<article class="stat">' +
          "<h3>" +
          item.value +
          "</h3>" +
          "<p>" +
          item.label +
          "</p>" +
          "</article>"
      )
      .join("");
  }

  if (projectsRoot) {
    projectsRoot.innerHTML = data.projects
      .map((project) => {
        const tags = project.tags.map((tag) => '<span class="tag">' + tag + "</span>").join("");

        return (
          '<article class="card">' +
          "<h3>" +
          project.title +
          "</h3>" +
          "<p>" +
          project.description +
          "</p>" +
          tags +
          "</article>"
        );
      })
      .join("");
  }

  if (timelineRoot) {
    timelineRoot.innerHTML = data.experience
      .map(
        (item) =>
          '<article class="timeline-item">' +
          "<h3>" +
          item.role +
          " · " +
          item.org +
          "</h3>" +
          "<p>" +
          item.period +
          "</p>" +
          "<p>" +
          item.summary +
          "</p>" +
          "</article>"
      )
      .join("");
  }

  if (backendRoot && Array.isArray(data.backendShowcase)) {
    backendRoot.innerHTML = data.backendShowcase
      .map((project) => {
        const tags = project.tags.map((tag) => '<span class="tag">' + tag + "</span>").join("");

        return (
          '<article class="card">' +
          "<h3>" +
          project.title +
          "</h3>" +
          "<p>" +
          project.description +
          "</p>" +
          tags +
          "</article>"
        );
      })
      .join("");
  }

  if (hiringList && Array.isArray(data.hiringPoints)) {
    hiringList.innerHTML = data.hiringPoints
      .map((point) => '<li class="signal-item">' + point + "</li>")
      .join("");
  }

  function runProject(command) {
    if (command === "run portfolio") {
      return [
        "Loading portfolio architecture...",
        "Frontend: HTML + CSS + Vanilla JS",
        "Data Layer: data/data.js",
        "Status: Running OK",
      ].join("\n");
    }

    if (command === "run api-demo") {
      return [
        "Sending request to /api/user...",
        "Processing...",
        'Response: { name: "Vaibhav", role: "Backend Developer" }',
      ].join("\n");
    }

    if (command === "run dsa") {
      return [
        "Running Binary Search...",
        "Array: [1, 3, 5, 7, 9]",
        "Target: 7",
        "Steps:",
        "-> mid = 5 miss",
        "-> mid = 7 found",
        "Time Complexity: O(log n)",
      ].join("\n");
    }

    return null;
  }

  const OS_SESSION_STORAGE_KEY = "portfolio_os_session_v1";

  function setBodyTheme(themeName) {
    const theme = String(themeName || "light").toLowerCase();
    document.body.classList.remove("theme-cyberpunk", "theme-matrix", "theme-dark");

    if (theme === "cyberpunk") {
      document.body.classList.add("theme-cyberpunk");
      return "cyberpunk";
    }

    if (theme === "matrix") {
      document.body.classList.add("theme-matrix");
      return "matrix";
    }

    if (theme === "dark") {
      document.body.classList.add("theme-dark");
      return "dark";
    }

    return "light";
  }

  function getBodyTheme() {
    if (document.body.classList.contains("theme-cyberpunk")) return "cyberpunk";
    if (document.body.classList.contains("theme-matrix")) return "matrix";
    if (document.body.classList.contains("theme-dark")) return "dark";
    return "light";
  }

  function readSessionState() {
    const raw = safeReadLocalStorage(OS_SESSION_STORAGE_KEY);
    if (!raw) {
      return {
        theme: "light",
        openWindows: [],
        windowPositions: {},
        lastEditorFilePath: "/home/about.txt",
        fileSystem: createDefaultFileSystem(),
      };
    }

    try {
      const parsed = JSON.parse(raw);
      return {
        theme: parsed && typeof parsed.theme === "string" ? parsed.theme : "light",
        openWindows: parsed && Array.isArray(parsed.openWindows) ? parsed.openWindows : [],
        windowPositions:
          parsed && parsed.windowPositions && typeof parsed.windowPositions === "object"
            ? parsed.windowPositions
            : {},
        lastEditorFilePath:
          parsed && typeof parsed.lastEditorFilePath === "string"
            ? parsed.lastEditorFilePath
            : "/home/about.txt",
        fileSystem:
          parsed && parsed.fileSystem && typeof parsed.fileSystem === "object"
            ? parsed.fileSystem
            : createDefaultFileSystem(),
      };
    } catch {
      return {
        theme: "light",
        openWindows: [],
        windowPositions: {},
        lastEditorFilePath: "/home/about.txt",
        fileSystem: createDefaultFileSystem(),
      };
    }
  }

  function writeSessionState(state) {
    safeWriteLocalStorage(OS_SESSION_STORAGE_KEY, JSON.stringify(state));
  }

  function applyTheme(name) {
    const normalized = String(name || "")
      .trim()
      .toLowerCase();
    if (!["cyberpunk", "matrix", "light", "dark"].includes(normalized)) {
      return "Unknown theme. Use: theme cyberpunk|matrix|dark|light";
    }
    const applied = setBodyTheme(normalized);
    const nextState = readSessionState();
    nextState.theme = applied;
    writeSessionState(nextState);
    return "Theme changed: " + applied;
  }

  async function askAI(prompt) {
    const lowerPrompt = prompt.toLowerCase();
    if (lowerPrompt.includes("backend")) {
      return [
        "AI Suggestion:",
        "Build a URL shortener with analytics.",
        "Stack: Node.js, Redis, PostgreSQL.",
        "Highlight: cache-first redirect path and expiry jobs.",
      ].join("\n");
    }
    if (lowerPrompt.includes("project")) {
      return [
        "AI Suggestion:",
        "1) Rate limiter service",
        "2) Realtime chat backend",
        "3) API gateway with auth and quota control",
      ].join("\n");
    }
    return [
      "AI Assistant:",
      "Try: ai build me a backend project",
      "Try: ai give me system design ideas",
    ].join("\n");
  }

  const AI_CONFIG_STORAGE_KEY = "portfolio_os_ai_config_v1";

  function safeReadLocalStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeWriteLocalStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function createAIRuntime() {
    const defaultConfig = {
      provider: "mock",
      model: "gpt-4o-mini",
      apiKey: "",
    };

    function readConfig() {
      const raw = safeReadLocalStorage(AI_CONFIG_STORAGE_KEY);
      if (!raw) return { ...defaultConfig };
      try {
        const parsed = JSON.parse(raw);
        return {
          provider:
            parsed && (parsed.provider === "openai" || parsed.provider === "openrouter")
              ? parsed.provider
              : "mock",
          model:
            parsed && typeof parsed.model === "string" && parsed.model.trim()
              ? parsed.model.trim()
              : defaultConfig.model,
          apiKey: parsed && typeof parsed.apiKey === "string" ? parsed.apiKey : "",
        };
      } catch {
        return { ...defaultConfig };
      }
    }

    let config = readConfig();

    function persistConfig() {
      safeWriteLocalStorage(AI_CONFIG_STORAGE_KEY, JSON.stringify(config));
    }

    return {
      getConfig() {
        return { ...config };
      },
      setProvider(provider) {
        config.provider = provider;
        persistConfig();
      },
      setModel(model) {
        config.model = model;
        persistConfig();
      },
      setApiKey(apiKey) {
        config.apiKey = apiKey;
        persistConfig();
      },
      clearApiKey() {
        config.apiKey = "";
        persistConfig();
      },
    };
  }

  async function requestRemoteAI(prompt, config) {
    const provider = config.provider;
    const apiKey = String(config.apiKey || "").trim();
    if (!apiKey) {
      throw new Error("No API key set. Use: ai key <your-key>");
    }

    const endpoint =
      provider === "openrouter"
        ? "https://openrouter.ai/api/v1/chat/completions"
        : "https://api.openai.com/v1/chat/completions";

    const headers = {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey,
    };

    if (provider === "openrouter") {
      headers["HTTP-Referer"] = window.location.origin;
      headers["X-Title"] = "Portfolio OS";
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 22000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: config.model,
          messages: [
            {
              role: "system",
              content:
                "You are an engineering mentor for a backend developer portfolio. Keep answers concise and practical.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("AI request failed: HTTP " + String(response.status));
      }

      const payload = await response.json();
      const output =
        payload &&
        payload.choices &&
        payload.choices[0] &&
        payload.choices[0].message &&
        payload.choices[0].message.content
          ? String(payload.choices[0].message.content).trim()
          : "No response text returned.";

      if (!output) {
        throw new Error("AI response was empty.");
      }

      return output;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  function createDefaultFileSystem() {
    return {
      "/home/about.txt":
        "Vaibhav Kushwaha\nBackend-focused engineer with strong DSA practice, API design focus, and system thinking.",
      "/home/projects.json": JSON.stringify(data.projects, null, 2),
      "/home/skills.txt": [
        "Java",
        "Data Structures & Algorithms",
        "Backend Architecture",
        "System Design",
        "Performance Optimization",
      ].join("\n"),
      "/home/contact.txt": [
        "email: professorauggie@gmail.com",
        "github: https://github.com/ProfessorAuggie",
        "linkedin: https://www.linkedin.com/in/professorauggie/",
      ].join("\n"),
    };
  }

  function buildTerminalHandlers(pushLine, clearTerminal, extras) {
    const advancedCommands = {
      "git status": "On branch main\nYour portfolio is up to date.",
      "git log": [
        "commit 3f2a1d - Added AI chatbot",
        "commit 7a9c21 - Implemented Tech Galaxy",
        "commit 1b8f44 - Solved 1000+ DSA problems",
      ].join("\n"),
      "git commit -m 'hire me'": "Changes accepted. Recruiter impressed.",
      "npm run hire": "Starting hiring process... Good choice.",
      "sudo hire vaibhav": "Permission granted. Welcome aboard.",
      clear: "CLEAR_TERMINAL",
    };

    const sectionTargets = new Set([
      "about",
      "projects",
      "backend",
      "experience",
      "bug-hunt",
      "terminal",
      "dev-os",
      "hiring",
      "contact",
    ]);

    const fileSystem = extras && extras.fileSystem ? extras.fileSystem : createDefaultFileSystem();
    const directories =
      extras && extras.directories instanceof Set ? extras.directories : new Set(["/", "/home"]);
    let cwd = extras && typeof extras.initialCwd === "string" ? extras.initialCwd : "/home";

    function hasFile(path) {
      return Object.prototype.hasOwnProperty.call(fileSystem, path);
    }

    function normalizePath(rawPath) {
      const path = rawPath.trim();
      const candidate = path.startsWith("/") ? path : cwd + "/" + path;
      const parts = candidate.split("/");
      const stack = [];

      for (const part of parts) {
        if (!part || part === ".") continue;
        if (part === "..") {
          stack.pop();
          continue;
        }
        stack.push(part);
      }

      return "/" + stack.join("/");
    }

    function listDirectory(path) {
      if (path === "/") {
        return ["home/"];
      }
      if (path === "/home") {
        const prefix = "/home/";
        return Object.keys(fileSystem)
          .filter((filePath) => filePath.startsWith(prefix))
          .map((filePath) => filePath.slice(prefix.length));
      }
      return [];
    }

    const infoCommands = {
      about:
        "Vaibhav Kushwaha: backend-focused engineer with strong DSA practice and systems mindset.",
      skills: [
        "Core Skills:",
        "- Java, DSA, API Design",
        "- Backend Architecture, System Design",
        "- Problem Solving, Performance Tuning",
      ].join("\n"),
      projects: data.projects
        .map((project, index) => {
          return (
            String(index + 1) +
            ". " +
            project.title +
            "\n   " +
            project.description +
            "\n   stack: " +
            project.tags.join(", ")
          );
        })
        .join("\n\n"),
      contact: [
        "Email: professorauggie@gmail.com",
        "GitHub: https://github.com/ProfessorAuggie",
        "LinkedIn: https://www.linkedin.com/in/professorauggie/",
      ].join("\n"),
    };

    const commandHints = [
      "help",
      "about",
      "skills",
      "projects",
      "contact",
      "clear",
      "ls",
      "pwd",
      "cd /home",
      "cd ..",
      "cat about.txt",
      "cat projects.json",
      "cat /home/skills.txt",
      "edit about.txt",
      "edit /home/projects.json",
      "write about.txt",
      "git status",
      "git log",
      "git commit -m 'hire me'",
      "npm run hire",
      "sudo hire vaibhav",
      "run portfolio",
      "run api-demo",
      "run dsa",
      "deploy",
      "theme cyberpunk",
      "theme matrix",
      "theme dark",
      "theme light",
      "open github",
      "open linkedin",
      "openapp terminal",
      "openapp explorer",
      "openapp editor",
      "openapp browser",
      "openapp typing",
      "ai status",
      "ai provider openrouter",
      "ai model gpt-4o-mini",
      "ai key <your-api-key>",
      "ai clear-key",
      "ai build me a backend project",
      "cd about",
    ];

    function jumpToSectionFromCd(command) {
      const section = command.split(" ")[1];
      const target = section ? document.getElementById(section) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function openExternal(command) {
      if (command === "open github") {
        window.open("https://github.com/ProfessorAuggie", "_blank", "noopener,noreferrer");
        return "Opening GitHub...";
      }
      if (command === "open linkedin") {
        window.open(
          "https://www.linkedin.com/in/professorauggie/",
          "_blank",
          "noopener,noreferrer"
        );
        return "Opening LinkedIn...";
      }
      return null;
    }

    return {
      commandHints,
      printBanner: function () {
        return pushLine(
          "output",
          [
            "Developer Terminal v3.0",
            "Type help to list commands.",
            "Try ls, cd /home, cat about.txt, run api-demo, theme cyberpunk, ai ...",
          ].join("\n"),
          true
        );
      },
      handleCommand: async function (rawCommand) {
        const command = rawCommand.trim();
        const lowerCmd = command.toLowerCase();

        if (!command) return;

        await pushLine("input", "$ " + command, false);

        if (lowerCmd === "help") {
          await pushLine(
            "output",
            [
              "Commands:",
              "help, about, skills, projects, contact, clear",
              "ls, pwd, cd <path|section>, cat <file>",
              "edit <file>, write <file>",
              "filesystem: /home/about.txt /home/projects.json /home/skills.txt /home/contact.txt",
              "git status, git log, git commit -m 'hire me'",
              "npm run hire, sudo hire vaibhav",
              "run portfolio, run api-demo, run dsa, deploy",
              "theme cyberpunk|matrix|dark|light",
              "open github, open linkedin",
              "openapp terminal|explorer|editor|browser|typing",
              "ai status | ai provider <openai|openrouter|mock>",
              "ai model <name> | ai key <key> | ai clear-key",
              "ai <prompt>",
            ].join("\n"),
            true
          );
          return;
        }

        if (lowerCmd === "pwd") {
          await pushLine("output", cwd, true);
          return;
        }

        if (lowerCmd === "ls") {
          const listed = listDirectory(cwd);
          await pushLine("output", listed.join("  "), true);
          return;
        }

        if (lowerCmd.startsWith("cd ")) {
          const argRaw = command.slice(3).trim();
          const argLower = argRaw.toLowerCase();

          if (sectionTargets.has(argLower)) {
            jumpToSectionFromCd("cd " + argLower);
            await pushLine("output", "Opening " + argLower + " section...", true);
            return;
          }

          const nextPath = normalizePath(argRaw || "/home");
          if (!directories.has(nextPath)) {
            await pushLine("error", "cd: no such directory: " + argRaw, true);
            return;
          }

          cwd = nextPath;
          await pushLine("output", "Directory changed to " + cwd, true);
          return;
        }

        if (lowerCmd.startsWith("cat ")) {
          const argRaw = command.slice(4).trim();
          const targetPath = normalizePath(argRaw);
          if (!hasFile(targetPath)) {
            await pushLine("error", "cat: no such file: " + argRaw, true);
            return;
          }
          await pushLine("output", fileSystem[targetPath], true);
          return;
        }

        if (lowerCmd.startsWith("edit ")) {
          const argRaw = command.slice(5).trim();
          const targetPath = normalizePath(argRaw);
          if (!hasFile(targetPath)) {
            await pushLine("error", "edit: no such file: " + argRaw, true);
            return;
          }
          if (!extras || typeof extras.onOpenFile !== "function") {
            await pushLine("error", "edit: editor integration is not available here.", true);
            return;
          }
          extras.onOpenFile(targetPath, String(fileSystem[targetPath]));
          await pushLine("output", "Opened in editor: " + targetPath, true);
          return;
        }

        if (lowerCmd.startsWith("write ")) {
          const argRaw = command.slice(6).trim();
          const targetPath = normalizePath(argRaw);
          if (!hasFile(targetPath)) {
            await pushLine("error", "write: no such file: " + argRaw, true);
            return;
          }
          if (!extras || typeof extras.getEditorContent !== "function") {
            await pushLine("error", "write: editor integration is not available here.", true);
            return;
          }
          const updatedContent = extras.getEditorContent();
          fileSystem[targetPath] = typeof updatedContent === "string" ? updatedContent : "";
          if (typeof extras.onFileSaved === "function") {
            extras.onFileSaved(targetPath, fileSystem[targetPath]);
          }
          await pushLine("output", "Saved " + targetPath, true);
          return;
        }

        if (infoCommands[lowerCmd]) {
          await pushLine("output", infoCommands[lowerCmd], true);
          return;
        }

        if (lowerCmd.startsWith("theme ")) {
          const chosenTheme = lowerCmd.replace("theme ", "").trim();
          const result = applyTheme(chosenTheme);
          if (extras && typeof extras.onThemeChange === "function") {
            extras.onThemeChange(getBodyTheme());
          }
          await pushLine("output", result, true);
          return;
        }

        if (lowerCmd.startsWith("ai ")) {
          const aiRaw = command.slice(3).trim();
          const aiLower = aiRaw.toLowerCase();
          const aiRuntime = extras && extras.aiRuntime ? extras.aiRuntime : null;

          if (aiLower === "status") {
            const cfg = aiRuntime
              ? aiRuntime.getConfig()
              : { provider: "mock", model: "gpt-4o-mini", apiKey: "" };
            const hasKey = Boolean(String(cfg.apiKey || "").trim());
            await pushLine(
              "output",
              [
                "AI status:",
                "provider: " + cfg.provider,
                "model: " + cfg.model,
                "apiKey: " + (hasKey ? "set" : "not set"),
              ].join("\n"),
              true
            );
            return;
          }

          if (aiLower.startsWith("provider ")) {
            if (!aiRuntime) {
              await pushLine("error", "ai provider: runtime not available.", true);
              return;
            }
            const provider = aiRaw.slice(9).trim().toLowerCase();
            if (!["openai", "openrouter", "mock"].includes(provider)) {
              await pushLine("error", "Use provider: openai | openrouter | mock", true);
              return;
            }
            aiRuntime.setProvider(provider);
            await pushLine("output", "AI provider set to " + provider, true);
            return;
          }

          if (aiLower.startsWith("model ")) {
            if (!aiRuntime) {
              await pushLine("error", "ai model: runtime not available.", true);
              return;
            }
            const model = aiRaw.slice(6).trim();
            if (!model) {
              await pushLine("error", "Usage: ai model <model-name>", true);
              return;
            }
            aiRuntime.setModel(model);
            await pushLine("output", "AI model set to " + model, true);
            return;
          }

          if (aiLower.startsWith("key ")) {
            if (!aiRuntime) {
              await pushLine("error", "ai key: runtime not available.", true);
              return;
            }
            const key = aiRaw.slice(4).trim();
            if (!key) {
              await pushLine("error", "Usage: ai key <api-key>", true);
              return;
            }
            aiRuntime.setApiKey(key);
            await pushLine("output", "API key saved in local browser storage.", true);
            return;
          }

          if (aiLower === "clear-key") {
            if (!aiRuntime) {
              await pushLine("error", "ai clear-key: runtime not available.", true);
              return;
            }
            aiRuntime.clearApiKey();
            await pushLine("output", "API key removed.", true);
            return;
          }

          const answer = await (async () => {
            if (!aiRuntime) return askAI(aiRaw);
            const cfg = aiRuntime.getConfig();
            if (cfg.provider === "mock") {
              return askAI(aiRaw);
            }

            try {
              return await requestRemoteAI(aiRaw, cfg);
            } catch (error) {
              const errText = String(error && error.message ? error.message : error);
              return [
                "Remote AI unavailable: " + errText,
                "Falling back to local suggestion engine.",
                "",
                await askAI(aiRaw),
              ].join("\n");
            }
          })();

          await pushLine("output", answer, true);
          return;
        }

        if (lowerCmd.startsWith("openapp ")) {
          if (extras && typeof extras.openApp === "function") {
            const key = lowerCmd.replace("openapp ", "").trim();
            const ok = extras.openApp(key);
            await pushLine("output", ok ? "App opened." : "Unknown app name.", true);
            return;
          }
        }

        const runOutput = runProject(lowerCmd);
        if (runOutput) {
          await pushLine("output", runOutput, true);
          return;
        }

        const openOutput = openExternal(lowerCmd);
        if (openOutput) {
          await pushLine("output", openOutput, true);
          return;
        }

        if (lowerCmd === "deploy") {
          await pushLine(
            "output",
            [
              "Deploying application...",
              "█░░░░░░░░░ 10%",
              "████░░░░░░ 40%",
              "███████░░░ 70%",
              "██████████ 100%",
              "",
              "Deployment successful!",
              "Live at: https://professorauggie.github.io/MyPortfolio/",
            ].join("\n"),
            true
          );
          return;
        }

        if (advancedCommands[lowerCmd]) {
          if (advancedCommands[lowerCmd] === "CLEAR_TERMINAL") {
            clearTerminal();
            return;
          }

          await pushLine("output", advancedCommands[lowerCmd], true);
          return;
        }

        await pushLine("error", "Command not found: " + command + ". Type help.", true);
      },
    };
  }

  function initTerminal(formEl, inputEl, outputEl, extras) {
    if (!formEl || !inputEl || !outputEl) return null;

    const maxTerminalLines =
      extras && Number.isInteger(extras.maxTerminalLines) ? extras.maxTerminalLines : 220;
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function wait(ms) {
      return new Promise((resolve) => window.setTimeout(resolve, ms));
    }

    async function pushLine(kind, text, animated) {
      const line = document.createElement("p");
      line.className = "terminal-line " + kind;
      outputEl.appendChild(line);

      const canAnimate = animated && !prefersReducedMotion && String(text).length <= 500;

      if (canAnimate) {
        const chars = String(text).split("");
        let buffer = "";
        for (const char of chars) {
          buffer += char;
          line.textContent = buffer;
          if (char !== "\n") {
            await wait(4);
          }
        }
      } else {
        line.textContent = text;
      }

      while (outputEl.children.length > maxTerminalLines) {
        outputEl.removeChild(outputEl.firstElementChild);
      }

      outputEl.scrollTop = outputEl.scrollHeight;
    }

    const handlers = buildTerminalHandlers(
      pushLine,
      function () {
        outputEl.innerHTML = "";
      },
      extras
    );

    formEl.addEventListener("submit", async (event) => {
      event.preventDefault();
      const command = inputEl.value;
      inputEl.value = "";
      if (command.trim()) {
        history.push(command.trim());
        historyIndex = history.length;
      }
      await handlers.handleCommand(command);
    });

    const history = [];
    let historyIndex = 0;

    inputEl.addEventListener("keydown", async (event) => {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        if (history.length === 0) return;
        historyIndex = Math.max(0, historyIndex - 1);
        inputEl.value = history[historyIndex] || "";
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (history.length === 0) return;
        historyIndex = Math.min(history.length, historyIndex + 1);
        inputEl.value = history[historyIndex] || "";
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        const raw = inputEl.value.trim().toLowerCase();
        const matches = handlers.commandHints.filter((hint) => hint.startsWith(raw));

        if (matches.length === 1) {
          inputEl.value = matches[0];
          return;
        }

        if (matches.length > 1) {
          await pushLine("output", "Suggestions: " + matches.slice(0, 8).join(" | "), true);
        }
      }
    });

    handlers.printBanner();

    return {
      pushLine,
    };
  }

  function inferMonacoLanguage(filePath) {
    const lowerPath = String(filePath || "").toLowerCase();
    if (lowerPath.endsWith(".js")) return "javascript";
    if (lowerPath.endsWith(".json")) return "json";
    if (lowerPath.endsWith(".html")) return "html";
    if (lowerPath.endsWith(".css")) return "css";
    if (lowerPath.endsWith(".md")) return "markdown";
    return "plaintext";
  }

  function loadMonaco() {
    if (window.monaco && window.monaco.editor) {
      return Promise.resolve(window.monaco);
    }

    if (window.__portfolioMonacoPromise) {
      return window.__portfolioMonacoPromise;
    }

    window.__portfolioMonacoPromise = new Promise((resolve, reject) => {
      function loadEditorMain() {
        if (typeof window.require !== "function") {
          reject(new Error("Monaco loader is unavailable."));
          return;
        }

        window.require.config({
          paths: {
            vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs",
          },
        });

        window.require(["vs/editor/editor.main"], () => {
          if (window.monaco && window.monaco.editor) {
            resolve(window.monaco);
          } else {
            reject(new Error("Monaco failed to initialize."));
          }
        });
      }

      if (typeof window.require === "function") {
        loadEditorMain();
        return;
      }

      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/require.js/2.3.6/require.min.js";
      script.async = true;
      script.onload = loadEditorMain;
      script.onerror = () => reject(new Error("Failed to load Monaco loader."));
      document.head.appendChild(script);
    });

    return window.__portfolioMonacoPromise;
  }

  function initDeveloperOS(aiRuntime) {
    const bootScreen = document.getElementById("boot-screen");
    const bootLog = document.getElementById("boot-log");
    const dock = document.getElementById("app-dock");
    const desktop = document.getElementById("desktop");
    const desktopIcons = document.getElementById("desktop-icons");
    const contextMenu = document.getElementById("desktop-context-menu");
    const startMenu = document.getElementById("start-menu");
    const startButton = document.getElementById("taskbar-start");
    const taskbarApps = document.getElementById("taskbar-apps");
    const taskbarClock = document.getElementById("taskbar-clock");
    const taskbarSystem = document.getElementById("taskbar-system");

    if (!bootScreen || !bootLog || !dock || !desktop) return;

    const windows = Array.from(desktop.querySelectorAll("[data-window]"));
    let zCounter = 20;
    let focusedWindow = null;
    let editorBootstrapped = false;

    const appMap = {
      terminal: "os-terminal-window",
      explorer: "os-explorer-window",
      editor: "os-editor-window",
      browser: "os-browser-window",
      projects: "os-projects-window",
      typing: "os-game-window",
    };

    const sessionState = readSessionState();
    const osFileSystem = {
      ...createDefaultFileSystem(),
      ...(sessionState.fileSystem && typeof sessionState.fileSystem === "object"
        ? sessionState.fileSystem
        : {}),
    };
    const osDirectories = new Set(["/", "/home"]);
    const restoredOpenWindows = Array.isArray(sessionState.openWindows)
      ? sessionState.openWindows
      : [];
    const restoredWindowPositions =
      sessionState.windowPositions && typeof sessionState.windowPositions === "object"
        ? sessionState.windowPositions
        : {};

    setBodyTheme(sessionState.theme || "light");

    let persistTimer = null;

    function schedulePersistSession() {
      if (persistTimer) {
        window.clearTimeout(persistTimer);
      }
      persistTimer = window.setTimeout(() => {
        const openWindows = windows
          .filter((win) => !win.classList.contains("hidden"))
          .map((win) => win.id);
        const windowPositions = {};
        windows.forEach((win) => {
          const left = win.style.left || "";
          const top = win.style.top || "";
          if (left || top) {
            windowPositions[win.id] = {
              left,
              top,
            };
          }
        });

        writeSessionState({
          theme: getBodyTheme(),
          openWindows,
          windowPositions,
          lastEditorFilePath: activeEditorFilePath,
          fileSystem: osFileSystem,
        });
      }, 120);
    }

    function bringToFront(win) {
      zCounter += 1;
      win.style.zIndex = String(zCounter);
      focusedWindow = win;
      syncTaskbarApps();
      schedulePersistSession();
    }

    function clearSnapState(win) {
      win.classList.remove("is-maximized", "is-snapped-left", "is-snapped-right");
    }

    function getWindowLabel(win) {
      const title = win.querySelector("[data-handle] span");
      if (!title) return "App";
      return title.textContent.replace(/\.app$/i, "").trim();
    }

    function syncTaskbarApps() {
      if (!taskbarApps) return;

      const openWindows = windows.filter((win) => !win.classList.contains("hidden"));
      taskbarApps.innerHTML = openWindows
        .map((win) => {
          const isActive = focusedWindow === win ? " active" : "";
          return (
            '<button type="button" class="taskbar-app-btn' +
            isActive +
            '" data-window-id="' +
            win.id +
            '">' +
            getWindowLabel(win) +
            "</button>"
          );
        })
        .join("");

      taskbarApps.querySelectorAll(".taskbar-app-btn").forEach((button) => {
        button.addEventListener("click", (event) => {
          event.stopPropagation();
          const id = button.getAttribute("data-window-id");
          if (!id) return;
          openWindowById(id);
          hideStartMenu();
          hideContextMenu();
        });
      });
    }

    function openWindowById(windowId) {
      const win = document.getElementById(windowId);
      if (!win) return false;
      win.classList.remove("is-closing");
      win.classList.remove("hidden");

      if (windowId === "os-editor-window") {
        ensureEditorMonaco();
      }

      bringToFront(win);
      win.classList.add("is-open");
      window.setTimeout(() => {
        win.classList.remove("is-open");
      }, 240);
      syncTaskbarApps();
      schedulePersistSession();
      return true;
    }

    function closeWindow(win) {
      win.classList.add("is-closing");
      window.setTimeout(() => {
        win.classList.add("hidden");
        win.classList.remove("is-closing");
        if (focusedWindow === win) {
          focusedWindow = null;
        }
        syncTaskbarApps();
        schedulePersistSession();
      }, 190);
    }

    function openAppByKey(key) {
      const id = appMap[key];
      if (!id) return false;
      return openWindowById(id);
    }

    function setThemeByAction(action) {
      const mapping = {
        "theme-light": "light",
        "theme-matrix": "matrix",
        "theme-cyberpunk": "cyberpunk",
        "theme-dark": "dark",
      };
      const theme = mapping[action];
      if (!theme) return;
      setBodyTheme(theme);
      schedulePersistSession();
    }

    function hideContextMenu() {
      if (!contextMenu) return;
      contextMenu.classList.add("hidden");
    }

    function hideStartMenu() {
      if (!startMenu) return;
      startMenu.classList.add("hidden");
    }

    function toggleStartMenu() {
      if (!startMenu) return;
      startMenu.classList.toggle("hidden");
    }

    function showContextMenu(x, y) {
      if (!contextMenu) return;
      const menuWidth = 200;
      const menuHeight = 240;
      const left = Math.max(8, Math.min(x, window.innerWidth - menuWidth - 8));
      const top = Math.max(8, Math.min(y, window.innerHeight - menuHeight - 8));
      contextMenu.style.left = left + "px";
      contextMenu.style.top = top + "px";
      contextMenu.classList.remove("hidden");
    }

    function refreshTaskbarInfo() {
      if (taskbarClock) {
        taskbarClock.textContent = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }
      if (taskbarSystem) {
        const platform = navigator.platform || "web";
        taskbarSystem.textContent = "OS: Portfolio | " + platform + " | online";
      }
    }

    windows.forEach((win) => {
      const handle = win.querySelector("[data-handle]");
      const closeBtn = win.querySelector("[data-close]");

      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          closeWindow(win);
        });
      }

      win.addEventListener("mousedown", () => {
        bringToFront(win);
      });

      if (!handle) return;

      handle.addEventListener("mousedown", (downEvent) => {
        if (window.matchMedia("(max-width: 900px)").matches) {
          return;
        }

        if (downEvent.target instanceof HTMLElement && downEvent.target.closest("button")) {
          return;
        }

        bringToFront(win);
        clearSnapState(win);
        const rect = win.getBoundingClientRect();
        const desktopRect = desktop.getBoundingClientRect();
        const offsetX = downEvent.clientX - rect.left;
        const offsetY = downEvent.clientY - rect.top;
        let latestX = downEvent.clientX;
        let latestY = downEvent.clientY;
        let frame = null;

        function paintPosition() {
          frame = null;
          win.classList.add("drag-active");
          const maxLeft = desktop.clientWidth - rect.width;
          const maxTop = desktop.clientHeight - rect.height;
          const left = Math.max(
            0,
            Math.min(latestX - desktopRect.left - offsetX, Math.max(maxLeft, 0))
          );
          const top = Math.max(
            0,
            Math.min(latestY - desktopRect.top - offsetY, Math.max(maxTop, 0))
          );
          win.style.left = left + "px";
          win.style.top = top + "px";
        }

        function onMove(moveEvent) {
          latestX = moveEvent.clientX;
          latestY = moveEvent.clientY;
          if (frame == null) {
            frame = window.requestAnimationFrame(paintPosition);
          }
        }

        function onUp() {
          if (frame != null) {
            window.cancelAnimationFrame(frame);
            frame = null;
          }

          const leftEdge = latestX - desktopRect.left;
          const rightEdge = desktopRect.right - latestX;
          const topEdge = latestY - desktopRect.top;
          const snapThreshold = 24;

          if (topEdge <= snapThreshold) {
            clearSnapState(win);
            win.classList.add("is-maximized");
            win.style.left = "";
            win.style.top = "";
          } else if (leftEdge <= snapThreshold) {
            clearSnapState(win);
            win.classList.add("is-snapped-left");
            win.style.left = "";
            win.style.top = "";
          } else if (rightEdge <= snapThreshold) {
            clearSnapState(win);
            win.classList.add("is-snapped-right");
            win.style.left = "";
            win.style.top = "";
          }

          win.classList.remove("drag-active");
          document.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseup", onUp);
          syncTaskbarApps();
          schedulePersistSession();
        }

        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
      });

      handle.addEventListener("dblclick", () => {
        if (window.matchMedia("(max-width: 900px)").matches) return;
        if (win.classList.contains("is-maximized")) {
          win.classList.remove("is-maximized");
        } else {
          clearSnapState(win);
          win.classList.add("is-maximized");
          win.style.left = "";
          win.style.top = "";
        }
        syncTaskbarApps();
        schedulePersistSession();
      });
    });

    dock.querySelectorAll(".dock-app").forEach((button) => {
      button.addEventListener("click", () => {
        const windowId = button.getAttribute("data-app");
        if (windowId) {
          openWindowById(windowId);
        }
        hideContextMenu();
        hideStartMenu();
      });
    });

    if (desktopIcons) {
      desktopIcons.querySelectorAll(".desktop-icon").forEach((button) => {
        button.addEventListener("click", () => {
          const windowId = button.getAttribute("data-app");
          if (windowId) {
            openWindowById(windowId);
          }
        });
      });
    }

    desktop.addEventListener("contextmenu", (event) => {
      if (window.matchMedia("(max-width: 900px)").matches) {
        return;
      }
      event.preventDefault();
      showContextMenu(event.clientX, event.clientY);
    });

    document.addEventListener("click", () => {
      hideContextMenu();
      hideStartMenu();
    });

    if (startButton) {
      startButton.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleStartMenu();
      });
    }

    if (startMenu) {
      startMenu.addEventListener("click", (event) => {
        event.stopPropagation();
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const windowId = target.getAttribute("data-app");
        if (!windowId) return;
        openWindowById(windowId);
        hideStartMenu();
      });
    }

    if (contextMenu) {
      contextMenu.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const action = target.getAttribute("data-action");
        if (!action) return;

        if (action === "open-terminal") openWindowById("os-terminal-window");
        if (action === "open-explorer") openWindowById("os-explorer-window");
        if (action === "open-projects") openWindowById("os-projects-window");
        if (action === "close-focused" && focusedWindow) closeWindow(focusedWindow);
        if (action.startsWith("theme-")) setThemeByAction(action);

        hideContextMenu();
        hideStartMenu();
      });
    }

    const explorerList = document.getElementById("explorer-list");
    if (explorerList) {
      const sections = [
        "home",
        "about",
        "projects",
        "backend",
        "experience",
        "bug-hunt",
        "terminal",
        "dev-os",
        "hiring",
        "contact",
      ];
      explorerList.innerHTML = sections
        .map(
          (id) =>
            '<button type="button" class="explorer-link" data-target="' +
            id +
            '">/' +
            id +
            "</button>"
        )
        .join("");

      explorerList.querySelectorAll(".explorer-link").forEach((button) => {
        button.addEventListener("click", () => {
          const targetId = button.getAttribute("data-target");
          const target = targetId ? document.getElementById(targetId) : null;
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
    }

    const editorInput = document.getElementById("os-editor-input");
    const editorMonacoRoot = document.getElementById("os-editor-monaco");
    const editorFile = document.getElementById("os-editor-file");
    const editorStatus = document.getElementById("os-editor-status");
    const editorRun = document.getElementById("os-editor-run");
    const editorSave = document.getElementById("os-editor-save");
    const editorOutput = document.getElementById("os-editor-output");

    let monacoEditor = null;
    const firstEditorFile =
      typeof sessionState.lastEditorFilePath === "string" &&
      Object.prototype.hasOwnProperty.call(osFileSystem, sessionState.lastEditorFilePath)
        ? sessionState.lastEditorFilePath
        : "/home/about.txt";
    let activeEditorFilePath = firstEditorFile;

    function setEditorStatus(text) {
      if (!editorStatus) return;
      editorStatus.textContent = text;
    }

    function setEditorFile(path) {
      if (!editorFile) return;
      editorFile.textContent = path;
    }

    function getEditorContent() {
      if (monacoEditor && typeof monacoEditor.getValue === "function") {
        return monacoEditor.getValue();
      }
      if (editorInput) {
        return editorInput.value;
      }
      return "";
    }

    function setEditorContent(content, filePath) {
      const path = filePath || activeEditorFilePath;
      activeEditorFilePath = path;
      setEditorFile(path);

      if (monacoEditor && monacoEditor.getModel()) {
        monacoEditor.setValue(content);
        window.monaco.editor.setModelLanguage(monacoEditor.getModel(), inferMonacoLanguage(path));
      }

      if (editorInput) {
        editorInput.value = content;
      }

      schedulePersistSession();
    }

    function ensureEditorMonaco() {
      if (editorBootstrapped || !editorMonacoRoot) {
        return;
      }
      editorBootstrapped = true;

      loadMonaco()
        .then((monaco) => {
          monacoEditor = monaco.editor.create(editorMonacoRoot, {
            value: getEditorContent(),
            language: inferMonacoLanguage(activeEditorFilePath),
            theme: "vs-dark",
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'IBM Plex Mono', monospace",
            lineNumbersMinChars: 3,
            roundedSelection: false,
            scrollBeyondLastLine: false,
          });

          if (editorInput) {
            editorInput.classList.add("hidden");
          }
          setEditorStatus("Monaco ready");
        })
        .catch(() => {
          if (editorInput) {
            editorInput.classList.remove("hidden");
          }
          if (editorMonacoRoot) {
            editorMonacoRoot.style.display = "none";
          }
          setEditorStatus("Fallback editor active");
        });
    }

    function openEditorFile(path, content) {
      openWindowById("os-editor-window");
      setEditorContent(content, path);
      setEditorStatus("Opened from terminal");
      schedulePersistSession();
    }

    if (editorInput && editorRun && editorOutput) {
      setEditorFile(activeEditorFilePath);
      setEditorContent(String(osFileSystem[activeEditorFilePath] || ""), activeEditorFilePath);
      setEditorStatus("Editor ready");

      if (editorSave) {
        editorSave.addEventListener("click", () => {
          osFileSystem[activeEditorFilePath] = getEditorContent();
          setEditorStatus("Saved to virtual FS");
          schedulePersistSession();
        });
      }

      editorRun.addEventListener("click", () => {
        try {
          const logs = [];
          const mockConsole = {
            log: (...args) => logs.push(args.join(" ")),
          };
          const runner = new Function("console", getEditorContent());
          runner(mockConsole);
          editorOutput.textContent = logs.length > 0 ? logs.join("\n") : "Code ran without output.";
        } catch (error) {
          editorOutput.textContent =
            "Runtime error: " + String(error && error.message ? error.message : error);
        }
      });
    }

    const browserFrame = document.getElementById("os-browser-frame");
    if (browserFrame) {
      browserFrame.srcdoc = [
        "<!doctype html><html><head><meta charset='utf-8'><style>",
        "body{font-family:system-ui;padding:16px;background:#f8fafc;color:#0f172a}",
        "h1{font-size:20px;margin:0 0 10px}",
        "a{display:block;margin:6px 0;color:#0f766e;text-decoration:none}",
        "</style></head><body>",
        "<h1>Project Browser</h1>",
        "<a href='#projects'>Open Featured Projects</a>",
        "<a href='#backend'>Open Backend Showcase</a>",
        "<a href='https://github.com/ProfessorAuggie' target='_blank' rel='noopener noreferrer'>Open GitHub</a>",
        "<p>Use the terminal command: open github</p>",
        "</body></html>",
      ].join("");
    }

    const osProjectsGrid = document.getElementById("os-projects-grid");
    if (osProjectsGrid) {
      const projects = Array.isArray(data.osProjects) ? data.osProjects : [];
      osProjectsGrid.innerHTML = projects
        .map((project) => {
          const tags = Array.isArray(project.stack)
            ? project.stack.map((item) => "<span>" + item + "</span>").join("")
            : "";

          const github = project.github || "#";
          const live = project.live || "#";

          return (
            '<article class="os-project-card">' +
            "<h4>" +
            project.title +
            "</h4>" +
            "<p>" +
            project.description +
            "</p>" +
            '<div class="os-project-tags">' +
            tags +
            "</div>" +
            '<div class="os-project-links">' +
            '<a href="' +
            github +
            '" target="_blank" rel="noopener noreferrer">GitHub</a>' +
            '<a href="' +
            live +
            '" target="_blank" rel="noopener noreferrer">Live</a>' +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    const typingTarget = document.getElementById("typing-target");
    const typingInput = document.getElementById("typing-input");
    const typingResult = document.getElementById("typing-result");

    if (typingTarget && typingInput && typingResult) {
      const phrase = "scale systems with clean interfaces";
      typingTarget.textContent = phrase;
      typingInput.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        const value = typingInput.value.trim();
        if (value === phrase) {
          typingResult.textContent = "Perfect. Accuracy 100%.";
        } else {
          typingResult.textContent = "Miss. Try again and match the phrase exactly.";
        }
      });
    }

    const osTerminal = initTerminal(
      document.getElementById("os-terminal-form"),
      document.getElementById("os-terminal-input"),
      document.getElementById("os-terminal-output"),
      {
        openApp: openAppByKey,
        fileSystem: osFileSystem,
        directories: osDirectories,
        onOpenFile: openEditorFile,
        getEditorContent,
        onFileSaved: (path, content) => {
          setEditorContent(content, path);
          setEditorStatus("Saved from terminal");
          schedulePersistSession();
        },
        onThemeChange: schedulePersistSession,
        aiRuntime,
      }
    );

    if (osTerminal) {
      osTerminal.pushLine("output", "Boot completed. Desktop ready.");
    }

    refreshTaskbarInfo();
    window.setInterval(refreshTaskbarInfo, 15000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        refreshTaskbarInfo();
      }
    });

    const bootMessages = [
      "Initializing system...",
      "Loading kernel...",
      "Mounting file system...",
      "Starting services...",
      "Welcome, Developer",
    ];

    let bootIndex = 0;

    function stepBoot() {
      if (bootIndex < bootMessages.length) {
        bootLog.textContent += (bootIndex === 0 ? "" : "\n") + bootMessages[bootIndex];
        bootIndex += 1;
        window.setTimeout(stepBoot, 450);
        return;
      }

      window.setTimeout(() => {
        bootScreen.classList.add("hidden");

        const validRestoredWindows = restoredOpenWindows.filter((id) =>
          Boolean(document.getElementById(id))
        );

        windows.forEach((win) => {
          const savedPos = restoredWindowPositions[win.id];
          if (savedPos && typeof savedPos === "object") {
            if (typeof savedPos.left === "string") {
              win.style.left = savedPos.left;
            }
            if (typeof savedPos.top === "string") {
              win.style.top = savedPos.top;
            }
          }
        });

        if (validRestoredWindows.length > 0) {
          validRestoredWindows.forEach((id) => {
            openWindowById(id);
          });
        } else {
          openWindowById("os-terminal-window");
          openWindowById("os-explorer-window");
        }

        syncTaskbarApps();
        schedulePersistSession();
      }, 400);
    }

    stepBoot();
  }

  const sharedAiRuntime = createAIRuntime();
  initTerminal(terminalForm, terminalInput, terminalOutput, {
    aiRuntime: sharedAiRuntime,
  });
  initDeveloperOS(sharedAiRuntime);

  function deepEqual(left, right) {
    if (Array.isArray(left) && Array.isArray(right)) {
      if (left.length !== right.length) return false;
      return left.every((item, index) => deepEqual(item, right[index]));
    }

    return left === right;
  }

  function formatValue(value) {
    return JSON.stringify(value);
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  async function runBugGame(game, sourceCode) {
    const results = [];

    try {
      const getFunction = new Function(
        sourceCode +
          "\nreturn typeof " +
          game.functionName +
          ' === "function" ? ' +
          game.functionName +
          " : null;"
      );

      const gameFunction = getFunction();

      if (typeof gameFunction !== "function") {
        return {
          passed: 0,
          total: game.tests.length,
          results: [],
          error: "Function not found. Keep the expected function name: " + game.functionName + ".",
        };
      }

      for (const testCase of game.tests) {
        const originalArgs = deepClone(testCase.args);
        let actual;
        let pass = false;
        let mutationSafe = true;

        try {
          actual = gameFunction(...testCase.args);
          if (actual && typeof actual.then === "function") {
            actual = await actual;
          }
          pass = deepEqual(actual, testCase.expected);

          if (testCase.noMutation) {
            mutationSafe = deepEqual(testCase.args, originalArgs);
            pass = pass && mutationSafe;
          }
        } catch (error) {
          actual = String(error && error.message ? error.message : error);
          pass = false;
        }

        results.push({
          args: testCase.args,
          expected: testCase.expected,
          actual,
          pass,
          mutationSafe,
          noMutation: Boolean(testCase.noMutation),
        });
      }

      const passed = results.filter((result) => result.pass).length;

      return {
        passed,
        total: results.length,
        results,
        error: "",
      };
    } catch (error) {
      return {
        passed: 0,
        total: game.tests.length,
        results: [],
        error: String(error && error.message ? error.message : error),
      };
    }
  }

  if (
    bugGames.length > 0 &&
    bugGameList &&
    bugGameTitle &&
    bugGamePrompt &&
    bugCode &&
    bugRun &&
    bugReset &&
    bugResult &&
    bugTestResults
  ) {
    let activeIndex = 0;

    function setResultMessage(text, isSuccess) {
      bugResult.textContent = text;
      bugResult.classList.toggle("success", Boolean(isSuccess));
      bugResult.classList.toggle("error", !isSuccess);
    }

    function renderTestResults(summary) {
      if (summary.error) {
        bugTestResults.innerHTML =
          '<li class="bug-test-item fail">Execution error: ' + summary.error + "</li>";
        return;
      }

      bugTestResults.innerHTML = summary.results
        .map((result, index) => {
          const status = result.pass ? "pass" : "fail";
          const mutationNote =
            result.noMutation && !result.mutationSafe ? " (input was mutated)" : "";
          return (
            '<li class="bug-test-item ' +
            status +
            '">' +
            "Test " +
            String(index + 1) +
            ": expected " +
            formatValue(result.expected) +
            ", got " +
            formatValue(result.actual) +
            mutationNote +
            "</li>"
          );
        })
        .join("");
    }

    function renderGameList() {
      bugGameList.innerHTML = bugGames
        .map((game, index) => {
          const activeClass = index === activeIndex ? " active" : "";
          return (
            '<button type="button" class="bug-game-tab' +
            activeClass +
            '" data-game-index="' +
            String(index) +
            '">' +
            game.title +
            "</button>"
          );
        })
        .join("");

      const buttons = bugGameList.querySelectorAll(".bug-game-tab");
      buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const rawIndex = button.getAttribute("data-game-index");
          const nextIndex = Number(rawIndex);
          if (!Number.isNaN(nextIndex)) {
            activeIndex = nextIndex;
            renderActiveGame();
          }
        });
      });
    }

    function renderActiveGame() {
      const game = bugGames[activeIndex];
      if (!game) return;

      bugGameTitle.textContent = game.title;
      bugGamePrompt.textContent = game.prompt;
      bugCode.value = game.starterCode;
      bugTestResults.innerHTML = "";
      setResultMessage("Run tests after your fix.", true);
      renderGameList();
    }

    bugRun.addEventListener("click", async () => {
      const game = bugGames[activeIndex];
      if (!game) return;

      const summary = await runBugGame(game, bugCode.value);
      renderTestResults(summary);

      if (summary.error) {
        setResultMessage("Could not run tests. Check syntax and function name.", false);
        return;
      }

      if (summary.passed === summary.total) {
        setResultMessage("All tests passed. Great debugging!", true);
      } else {
        setResultMessage(
          "Passed " + String(summary.passed) + " of " + String(summary.total) + " tests.",
          false
        );
      }
    });

    bugReset.addEventListener("click", () => {
      const game = bugGames[activeIndex];
      if (!game) return;
      bugCode.value = game.starterCode;
      bugTestResults.innerHTML = "";
      setResultMessage("Code reset. Try again.", true);
    });

    renderActiveGame();
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
})();
