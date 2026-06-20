const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const slider = document.getElementById("angleSlider");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight - 100;

function drawBranch(x, y, len, angle, width) {

    if (len < 10) return;

    ctx.lineWidth = width;
    ctx.strokeStyle = "lime";

    ctx.beginPath();
    ctx.moveTo(x, y);

    let x2 = x + len * Math.cos(angle);
    let y2 = y + len * Math.sin(angle);

    ctx.lineTo(x2, y2);
    ctx.stroke();

    drawBranch(x2, y2, len * 0.75, angle - slider.value * Math.PI / 180, width * 0.7);
    drawBranch(x2, y2, len * 0.75, angle + slider.value * Math.PI / 180, width * 0.7);
}

function draw() {

    ctx.clearRect(0,0,canvas.width,canvas.height);

    drawBranch(
        canvas.width/2,
        canvas.height,
        120,
        -Math.PI/2,
        10
    );
}

slider.addEventListener("input", draw);

draw();