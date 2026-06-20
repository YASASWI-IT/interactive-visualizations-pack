const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

const mouse = {
    x: undefined,
    y: undefined
};

window.addEventListener("mousemove", e=>{
    mouse.x = e.x;
    mouse.y = e.y;

    for(let i=0;i<5;i++){
        particles.push({
            x: mouse.x,
            y: mouse.y,
            size: Math.random()*8+2,
            dx: (Math.random()-0.5)*4,
            dy: (Math.random()-0.5)*4,
            color:`hsl(${Math.random()*360},100%,50%)`
        });
    }
});

function animate(){

    ctx.fillStyle="rgba(0,0,0,0.1)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.x += p.dx;
        p.y += p.dy;
        p.size *= 0.98;

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if(p.size<0.5){
            particles.splice(index,1);
        }
    });

    requestAnimationFrame(animate);
}

animate();