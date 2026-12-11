
const noButtons = document.querySelectorAll(".no-btn");

// NO button movement
noButtons.forEach(button => {
    let escapeCount = 0;

    button.addEventListener("mouseenter", () => {
        if (escapeCount < 20) {
            const x = Math.random() * 300 - 200;
            const y = Math.random() * 100 - 200;

            button.style.transform = `translate(${x}px, ${y}px)`;
            escapeCount++;
        }
    });

    button.addEventListener("click", () => {
        if (escapeCount >= 20) {
            alert("so you really said NO?");
        }
    });
});


// Falling petals
function createPetal() {
    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration =
        (Math.random() * 4 + 4) + "s";

    petal.style.background = [
        "#ffb7c9",
        "#ffd6e0",
        "#fff0f3",
        "#f8a5b8"
    ][Math.floor(Math.random() * 4)];

    document.querySelector(".petal-container")
        .appendChild(petal);

    setTimeout(() => petal.remove(), 8000);
}


// YES button
const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", () => {

    if (!window.petalInterval) {
        window.petalInterval = setInterval(createPetal, 150);
    }

    document.querySelector(".yes-message").style.display = "block";

});
