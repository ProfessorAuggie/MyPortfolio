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

  function applyTheme(name) {
    document.body.classList.remove("theme-cyberpunk", "theme-matrix");
    if (name === "cyberpunk") {
      document.body.classList.add("theme-cyberpunk");
      return "Theme changed: cyberpunk";
    }
    if (name === "matrix") {
      document.body.classList.add("theme-matrix");
      return "Theme changed: matrix";
    }
    if (name === "light") {
      return "Theme changed: light";
    }
    return "Unknown theme. Use: theme cyberpunk|matrix|light";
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

    const fileSystem = {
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

    const directories = new Set(["/", "/home"]);
    let cwd = "/home";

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
        return ["about.txt", "projects.json", "skills.txt", "contact.txt"];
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
      "theme light",
      "open github",
      "open linkedin",
      "openapp terminal",
      "openapp explorer",
      "openapp editor",
      "openapp browser",
      "openapp typing",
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
              "filesystem: /home/about.txt /home/projects.json /home/skills.txt /home/contact.txt",
              "git status, git log, git commit -m 'hire me'",
              "npm run hire, sudo hire vaibhav",
              "run portfolio, run api-demo, run dsa, deploy",
              "theme cyberpunk|matrix|light",
              "open github, open linkedin",
              "openapp terminal|explorer|editor|browser|typing",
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
          if (!fileSystem[targetPath]) {
            await pushLine("error", "cat: no such file: " + argRaw, true);
            return;
          }
          await pushLine("output", fileSystem[targetPath], true);
          return;
        }

        if (infoCommands[lowerCmd]) {
          await pushLine("output", infoCommands[lowerCmd], true);
          return;
        }

        if (lowerCmd.startsWith("theme ")) {
          await pushLine("output", applyTheme(lowerCmd.replace("theme ", "").trim()), true);
          return;
        }

        if (lowerCmd.startsWith("ai ")) {
          const answer = await askAI(command.slice(3).trim());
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

    function wait(ms) {
      return new Promise((resolve) => window.setTimeout(resolve, ms));
    }

    async function pushLine(kind, text, animated) {
      const line = document.createElement("p");
      line.className = "terminal-line " + kind;
      outputEl.appendChild(line);

      if (animated) {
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

  function initDeveloperOS() {
    const bootScreen = document.getElementById("boot-screen");
    const bootLog = document.getElementById("boot-log");
    const dock = document.getElementById("app-dock");
    const desktop = document.getElementById("desktop");
    const desktopIcons = document.getElementById("desktop-icons");
    const contextMenu = document.getElementById("desktop-context-menu");
    const taskbarClock = document.getElementById("taskbar-clock");
    const taskbarSystem = document.getElementById("taskbar-system");

    if (!bootScreen || !bootLog || !dock || !desktop) return;

    const windows = Array.from(desktop.querySelectorAll("[data-window]"));
    let zCounter = 20;
    let focusedWindow = null;

    const appMap = {
      terminal: "os-terminal-window",
      explorer: "os-explorer-window",
      editor: "os-editor-window",
      browser: "os-browser-window",
      projects: "os-projects-window",
      typing: "os-game-window",
    };

    function bringToFront(win) {
      zCounter += 1;
      win.style.zIndex = String(zCounter);
      focusedWindow = win;
    }

    function openWindowById(windowId) {
      const win = document.getElementById(windowId);
      if (!win) return false;
      win.classList.remove("is-closing");
      win.classList.remove("hidden");
      bringToFront(win);
      win.classList.add("is-open");
      window.setTimeout(() => {
        win.classList.remove("is-open");
      }, 240);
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
      if (theme === "dark") {
        document.body.classList.remove("theme-matrix", "theme-cyberpunk");
        document.body.classList.add("theme-dark");
      } else if (theme === "light") {
        document.body.classList.remove("theme-matrix", "theme-cyberpunk", "theme-dark");
      } else {
        document.body.classList.remove("theme-dark");
        if (theme === "matrix") {
          document.body.classList.add("theme-matrix");
          document.body.classList.remove("theme-cyberpunk");
        }
        if (theme === "cyberpunk") {
          document.body.classList.add("theme-cyberpunk");
          document.body.classList.remove("theme-matrix");
        }
      }
    }

    function hideContextMenu() {
      if (!contextMenu) return;
      contextMenu.classList.add("hidden");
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
        const rect = win.getBoundingClientRect();
        const desktopRect = desktop.getBoundingClientRect();
        const offsetX = downEvent.clientX - rect.left;
        const offsetY = downEvent.clientY - rect.top;

        function onMove(moveEvent) {
          win.classList.add("drag-active");
          const maxLeft = desktop.clientWidth - rect.width;
          const maxTop = desktop.clientHeight - rect.height;
          const left = Math.max(
            0,
            Math.min(moveEvent.clientX - desktopRect.left - offsetX, Math.max(maxLeft, 0))
          );
          const top = Math.max(
            0,
            Math.min(moveEvent.clientY - desktopRect.top - offsetY, Math.max(maxTop, 0))
          );
          win.style.left = left + "px";
          win.style.top = top + "px";
        }

        function onUp() {
          win.classList.remove("drag-active");
          document.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseup", onUp);
        }

        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
      });
    });

    dock.querySelectorAll(".dock-app").forEach((button) => {
      button.addEventListener("click", () => {
        const windowId = button.getAttribute("data-app");
        if (windowId) {
          openWindowById(windowId);
        }
        hideContextMenu();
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
    });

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
    const editorRun = document.getElementById("os-editor-run");
    const editorOutput = document.getElementById("os-editor-output");

    if (editorInput && editorRun && editorOutput) {
      editorRun.addEventListener("click", () => {
        try {
          const logs = [];
          const mockConsole = {
            log: (...args) => logs.push(args.join(" ")),
          };
          const runner = new Function("console", editorInput.value);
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
      }
    );

    if (osTerminal) {
      osTerminal.pushLine("output", "Boot completed. Desktop ready.");
    }

    refreshTaskbarInfo();
    window.setInterval(refreshTaskbarInfo, 1000);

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
        openWindowById("os-terminal-window");
        openWindowById("os-explorer-window");
      }, 400);
    }

    stepBoot();
  }

  initTerminal(terminalForm, terminalInput, terminalOutput, null);
  initDeveloperOS();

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
