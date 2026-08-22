const startButton =
    document.getElementById("startButton");

const cakeSection =
    document.querySelector(".cake-section");


startButton.addEventListener("click", () => {

    cakeSection.scrollIntoView({
        behavior: "smooth"
    });

});