const btn = document.getElementById("landing-btn");
const landingPage = document.getElementById("landing-page-wrapper");

btn.addEventListener('click', () => {
    landingPage.classList.add("close");
})

window.onload = function () {
    let canvas = document.getElementById("canv");

    let context = canvas.getContext("2d");

    context.font = "50px sans-serif";
    context.fillStyle = "grey";
    context.textAlign = "center";

    let string = "happy birthday!";
    let angle = Math.PI * 0.6;
    let radius = 200;

    context.translate(300, 300);
    context.rotate(-1 * angle / 2);

    for (let i = 0; i < string.length; i ++) {
        context.rotate(angle / string.length);
        context.save();
        context.translate(0, -1 * radius);
        context.fillText(string[i], 0, 0);
        context.restore();
    };
};

