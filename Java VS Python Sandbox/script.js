const cards = document.querySelectorAll(".card")
const modal = document.querySelector(".modal")
const closeButton = document.querySelector(".close-modal")
cards.forEach(function(card, index) {
    card.addEventListener("click", function() {
        window.location.href = "playground.html?concept=" + (index + 1);
    })
})
const terminals = document.querySelectorAll(".terminal");

terminals.forEach(function(terminal) {
    const textarea = terminal.querySelector("textarea");
    const resetButton = terminal.querySelectorAll("button")[1];
    let originalText = textarea.value;
    const runButton = terminal.querySelectorAll("button")[0];
    const output = terminal.querySelector(".terminal-output");
    let history = [];
    const historyButton = terminal.querySelectorAll("button")[2];
    const historyPanel = terminal.querySelector(".history-panel");
    const historyList = terminal.querySelector(".history-list");
    historyButton.addEventListener("click", function() {
        historyPanel.hidden = !historyPanel.hidden;
        historyList.innerHTML = "";
        history.forEach(function(version, index) {
            const button = document.createElement("button");
            button.textContent = "Version " + (index + 1);
            button.addEventListener("click", function() {
                textarea.value = version;
                historyPanel.hidden = true;
            });

            historyList.appendChild(button);
        })
    })
    runButton.addEventListener("click", async function() {
        history.push(textarea.value);

        const heading = terminal.querySelector("h3").textContent;
        output.textContent = "Running...";

        if (heading.toLowerCase().includes("python")) {
            output.textContent = await runPythonCode(textarea.value);
        }else {
            output.textContent = await runJavaCode(textarea.value);
        }
    });

    resetButton.addEventListener("click", function() {
        textarea.value = textarea.defaultValue;
    });
});

const practiceProblemsbyConcept = {
    "About": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "Problem 5", hint: "Hint 5"}
    ],
    "Print": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "problem 5", hint: "Hint 5"}
    ],
    "Variables": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "problem 5", hint: "Hint 5"}
    ],
    "If/Else Statements": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "problem 5", hint: "Hint 5"}
    ],
    "For Loops": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "problem 5", hint: "Hint 5"}
    ],
    "While Loops": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "problem 5", hint: "Hint 5"}
    ],
    "Do-While Loops": [
        { question: "Problem 1", hint: "Hint 1"},
        { question: "Problem 2", hint: "Hint 2"},
        { question: "Problem 3", hint: "Hint 3"},
        { question: "Problem 4", hint: "Hint 4"},
        { question: "problem 5", hint: "Hint 5"}
    ],
};

const conceptNames = [
    "About",
    "Print",
    "Variables",
    "If/Else Statements",
    "For Loops",
    "While Loops",
    "Do-While Loops"
];

const params = new URLSearchParams(window.location.search);
const conceptNumber = Number(params.get("concept"));

function renderPracticeProblems(conceptName) {
    const list = document.querySelector(".practice-list");
    if (!list) return;

    list.innerHTML = "";
    const problems = practiceProblemsbyConcept[conceptName] || [];

    problems.forEach(function(item, index) {
        const card = document.createElement("div");
        card.className = "practice-item"; 
        card.innerHTML = "<p><strong>" + (index + 1) +  ".</strong>" + item.question + "</p>" + "<details><summary>Hint</summary><p>" + item.hint + "</p></details>";
        list.appendChild(card);
    });
}

const conceptHeading = document.querySelector(".playground-content h2");
if ((conceptHeading && conceptNumber >= 1) && conceptNumber <= 6) {
    conceptHeading.textContent = conceptNames[conceptNumber - 1]
    renderPracticeProblems(conceptNames[conceptNumber - 1]);
}
let pyodideInstance = null;
async function runPythonCode(code) {
    let outputText = "";

    try {
        if(typeof loadPyodide !== "function") {
            return "Pyodide script not loaded in playground.html.";
        }
        if (!pyodideInstance) {
            pyodideInstance = await loadPyodide();
        }

        pyodideInstance.setStdout({
            batched: function(text) {
                outputText += text + "\n";
            }
        });

        await pyodideInstance.runPythonAsync(code);
        return outputText.trim() || "No output";
        } catch (error) {
        return "Python Error: " + error.message;
        }
}


async function runJavaCode(code) {
    if (!code || !code.trim()) {
        return "Please enetr code first";
    }

    try {
        const response = await fetch ("https://api.codapi.org/v1/exec", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                sandbox: "java",
                command: "run",
                files: {
                    "": code
                }
            })
        });

        if (!response.ok) {
            return "Codapi error: HTTP " + response.status;
        }

        const data = await response.json();
        return (data.stdout || data.stderr || "No output").trim();
    } catch (error) {
        return "Java Runner Error: " + error.message;
    }
}

const starterFilesByConcept = {
    "About": {
        java: "Java Files/About.java",
        python: "Python Files/About.py"
    },
    "Print": {
        java: "Java Files/Print.java",
        python: "Python Files/Print.py"
    },
    "Variables": {
        java: "Java Files/Variables.java",
        python: "Python Files/Variables.py"
    },
    "If/Else Statements": {
        java: "Java Files/If_Else_Statements.java",
        python: "Python Files/If-Else_Statements.py"
    },
    "For Loops": {
        java: "Java Files/For_Loops.java",
        python: "Python Files/For_Loops.py"
    },
    "While Loops": {
        java: "Java Files/While_Loops.java",
        python: "Python Files/While_Loops.py"
    },
    "Do-While Loops": {
        java: "Java Files/Do_While_Loops.java",
        python: "Python Files/Do-While_Loops.py"
    }
}

async function loadStarterFile(filePath, textarea, onLoaded) {
    if (!filePath || !textarea) return;
    try {
        const response = await fetch(encodeURI(filePath));
        if (response.ok) {
            const text = await response.text();
            textarea.defaultValue = text;
            textarea.value = text;
        }
    } catch (error) {
        console.error("Could not load starter file:", filePath, error);
    }
}

const conceptFiles = starterFilesByConcept[conceptNames[conceptNumber - 1]];

if (conceptFiles) {
    terminals.forEach(function(terminal) {
        const heading = terminal.querySelector("h3").textContent.toLowerCase();
        const textarea = terminal.querySelector("textarea");

        if (heading.includes("java")) {
            loadStarterFile(conceptFiles.java, textarea);
        } else {
            loadStarterFile(conceptFiles.python, textarea);
        }
    });
}