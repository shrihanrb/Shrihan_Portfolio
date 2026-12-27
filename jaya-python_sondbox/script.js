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