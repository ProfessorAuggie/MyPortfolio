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

  if (terminalOutput && terminalForm && terminalInput) {
    const advancedCommands = {
      ls: "about  projects  backend  experience  bug-hunt  terminal  hiring  contact",
      pwd: "/home/vaibhav/portfolio",
      "cd about": "Opening About section...",
      "cd projects": "Opening Projects section...",
      "cd backend": "Opening Backend section...",
      "cd experience": "Opening Experience section...",
      "cd bug-hunt": "Opening Bug Hunt section...",
      "cd terminal": "Already here.",
      "cd hiring": "Opening Hiring section...",
      "cd contact": "Opening Contact section...",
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

    function pushTerminalLine(kind, text) {
      const line = document.createElement("p");
      line.className = "terminal-line " + kind;
      line.textContent = text;
      terminalOutput.appendChild(line);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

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

    function printBanner() {
      const intro = [
        "Developer Terminal v2.0",
        "Type help to list commands.",
        "Try run portfolio, run api-demo, run dsa, deploy, open github.",
      ].join("\n");
      pushTerminalLine("output", intro);
    }

    function handleCommand(rawCommand) {
      const command = rawCommand.trim();
      const lowerCmd = command.toLowerCase();

      if (!command) return;

      pushTerminalLine("input", "$ " + command);

      if (lowerCmd === "help") {
        pushTerminalLine(
          "output",
          [
            "Commands:",
            "help, clear, ls, pwd",
            "cd about|projects|backend|experience|bug-hunt|terminal|hiring|contact",
            "git status, git log, git commit -m 'hire me'",
            "npm run hire, sudo hire vaibhav",
            "run portfolio, run api-demo, run dsa, deploy",
            "open github, open linkedin",
          ].join("\n")
        );
        return;
      }

      const runOutput = runProject(lowerCmd);
      if (runOutput) {
        pushTerminalLine("output", runOutput);
        return;
      }

      const openOutput = openExternal(lowerCmd);
      if (openOutput) {
        pushTerminalLine("output", openOutput);
        return;
      }

      if (lowerCmd === "deploy") {
        pushTerminalLine(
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
          ].join("\n")
        );
        return;
      }

      if (advancedCommands[lowerCmd]) {
        if (advancedCommands[lowerCmd] === "CLEAR_TERMINAL") {
          terminalOutput.innerHTML = "";
          return;
        }

        pushTerminalLine("output", advancedCommands[lowerCmd]);

        if (lowerCmd.startsWith("cd ")) {
          jumpToSectionFromCd(lowerCmd);
        }

        return;
      }

      pushTerminalLine("error", "Command not found: " + command + ". Type help.");
    }

    terminalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const command = terminalInput.value;
      terminalInput.value = "";
      handleCommand(command);
    });

    printBanner();
  }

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
