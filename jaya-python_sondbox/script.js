const cards = document.querySelectorAll(".card")
const modal = document.querySelector(".modal")
const closeButton = document.querySelector(".close-modal")
cards.forEach(function(card) {
    card.addEventListener("click", function() {
        modal.classList.add("open")
    });
});
closeButton.addEventListener("click", function() {
    modal.classList.remove("open");
});
const terminals = document.querySelectorAll(".terminal");

terminals.forEach(function(terminal) {
    const textarea = terminal.querySelector("textarea");
    const resetButton = terminal.querySelectorAll("button")[1];
    const originalText = textarea.value;

    resetButton.addEventListener("click", function() {
        textarea.value = originalText;
    });
});