const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const balls = [];

window.addEventListener("click", (e) => {
    balls.push({
        x: e.x,
        y: e.y,
        radius: 20,
        dx: (Math.random() - 0.5) * 8,
        dy: (Math.random() - 0.5) * 8,
        color: `hsl(${Math.random()*360},100%,50%)`
    });
});

function animate() {

    ctx.clearRect(0,0,canvas.width,canvas.height);

    balls.forEach(ball => {

        ball.x += ball.dx;
        ball.y += ball.dy;

        if(ball.x < ball.radius || ball.x > canvas.width - ball.radius)
            ball.dx *= -1;

        if(ball.y < ball.radius || ball.y > canvas.height - ball.radius)
            ball.dy *= -1;

        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI*2);
        ctx.fillStyle = ball.color;
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

animate();