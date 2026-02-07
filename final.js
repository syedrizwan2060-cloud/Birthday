const lines = document.querySelectorAll(".line");
const finalLine = document.querySelector(".final");
const music = document.getElementById("finalMusic");

// MUSIC
music.volume = 0.4;
music.play();

// TEXT TIMING
let delay = 1000;
lines.forEach(line => {
  setTimeout(() => line.style.opacity = 1, delay);
  delay += 1600;
});

setTimeout(() => {
  finalLine.style.opacity = 1;
  startFireworks(); // 🎆 start fireworks ONLY here
}, delay + 1200);

// MUSIC FADE OUT
setTimeout(() => {
  const fade = setInterval(() => {
    if (music.volume > 0.05) music.volume -= 0.02;
    else {
      music.pause();
      clearInterval(fade);
    }
  }, 200);
}, delay + 3500);


//
// ✨ PARTICLES (SOFT FLOATING)
//
const pCanvas = document.getElementById("particles");
const pCtx = pCanvas.getContext("2d");

pCanvas.width = innerWidth;
pCanvas.height = innerHeight;

const particles = Array.from({ length: 40 }, () => ({
  x: Math.random() * pCanvas.width,
  y: Math.random() * pCanvas.height,
  r: Math.random() * 2 + 1,
  s: Math.random() * 0.3 + 0.1
}));

function animateParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  pCtx.fillStyle = "rgba(255,255,255,0.5)";

  particles.forEach(p => {
    p.y -= p.s;
    if (p.y < 0) p.y = pCanvas.height;

    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fill();
  });

  requestAnimationFrame(animateParticles);
}
animateParticles();


//
// 🎆 FIREWORKS (SLOW & SUBTLE)
//
const fCanvas = document.getElementById("fireworks");
const fCtx = fCanvas.getContext("2d");

fCanvas.width = innerWidth;
fCanvas.height = innerHeight;

let fireworks = [];

function startFireworks() {
  setInterval(() => {
    fireworks.push({
      x: Math.random() * fCanvas.width,
      y: Math.random() * fCanvas.height * 0.5,
      r: 0
    });
  }, 1500);
}

function animateFireworks() {
  fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);

  fireworks.forEach((fw, i) => {
    fw.r += 0.8;
    fCtx.beginPath();
    fCtx.arc(fw.x, fw.y, fw.r, 0, Math.PI * 2);
    fCtx.strokeStyle = "rgba(255,215,0,0.5)";
    fCtx.stroke();

    if (fw.r > 60) fireworks.splice(i, 1);
  });

  requestAnimationFrame(animateFireworks);
}
animateFireworks();
