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
    const originalText = textarea.value;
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
    runButton.addEventListener("click", function() {
        history.push(textarea.value);
        output.textContent = "Simulated Output: Program executed!";
    });

    resetButton.addEventListener("click", function() {
        textarea.value = originalText;
    });
});
const params = new URLSearchParams(window.location.search);
const conceptNumber = Number(params.get("concept"));
const conceptNames = [
    "Variables",
    "Data Types",
    "If/Else Statements",
    "For Loops",
    "While Loops",
    "Do-While Loops"
];
const conceptHeading = document.querySelector(".playground-content h2");
if ((conceptHeading && conceptNumber >= 1) && conceptNumber <= 6) {
    conceptHeading.textContent = conceptNames[conceptNumber - 1]
}