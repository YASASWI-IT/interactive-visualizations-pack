const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

// Planets data
const planets = [
    { radius: 30, distance: 80, speed: 0.02, color: "gray" },   // Mercury
    { radius: 40, distance: 120, speed: 0.015, color: "orange" }, // Venus
    { radius: 50, distance: 160, speed: 0.01, color: "blue" },   // Earth
    { radius: 45, distance: 200, speed: 0.008, color: "red" },   // Mars
];

let angle = 0;

function drawSun() {
    ctx.beginPath();
    ctx.arc(centerX, centerY, 60, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
}

function drawPlanets() {
    planets.forEach(p => {

        let x = centerX + Math.cos(angle * p.speed) * p.distance;
        let y = centerY + Math.sin(angle * p.speed) * p.distance;

        // orbit path
        ctx.beginPath();
        ctx.arc(centerX, centerY, p.distance, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.stroke();

        // planet
        ctx.beginPath();
        ctx.arc(x, y, p.radius / 5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSun();
    drawPlanets();

    angle += 1;

    requestAnimationFrame(animate);
}

animate();