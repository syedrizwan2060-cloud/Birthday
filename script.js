const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
const blowBtn = document.getElementById("blowBtn");
const candle = document.getElementById("candle");
const music = document.getElementById("bgMusic");

const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const toPage3ABtn = document.getElementById("toPage3ABtn");
const toStoryBtn = document.getElementById("toStoryBtn");
const backTo2Btn = document.getElementById("backTo2Btn");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3a = document.getElementById("page3a");
const page3b = document.getElementById("page3b");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];
let running = false;
let fireworkInterval;

/* FIREWORK CLASS */
class Firework {
  constructor(x, y) {
    this.particles = [];
    for (let i = 0; i < 40; i++) {
      this.particles.push({
        x, y,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 4 + 2,
        life: 80
      });
    }
  }

  update() {
    this.particles.forEach(p => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.life--;
    });
  }

  draw() {
    this.particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;
      ctx.fill();
    });
  }
}

function animateFireworks() {
  if (!running) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((fw, i) => {
    fw.update();
    fw.draw();
    if (fw.particles[0].life <= 0) fireworks.splice(i, 1);
  });

  requestAnimationFrame(animateFireworks);
}

function launchFirework() {
  fireworks.push(
    new Firework(
      Math.random() * canvas.width,
      Math.random() * canvas.height * 0.5
    )
  );
}

function stopFireworks() {
  running = false;
  clearInterval(fireworkInterval);
  fireworks = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* BLOW CANDLE */
blowBtn.onclick = () => {
  candle.style.transform = "scale(0)";
  candle.style.opacity = "0";

  music.play();

  running = true;
  animateFireworks();
  fireworkInterval = setInterval(launchFirework, 700);

  blowBtn.disabled = true;
  blowBtn.innerText = "Make a Wish ❤️";

  setTimeout(() => nextBtn.classList.remove("hidden"), 1200);
};

/* PAGE 1 → 2 */
nextBtn.onclick = () => {
  page1.classList.remove("active");
  page1.classList.add("exit-left");
  page2.classList.add("active");
};

/* PAGE 2 → BACK */
backBtn.onclick = () => {
  page2.classList.remove("active");
  page1.classList.remove("exit-left");
  page1.classList.add("active");
};

/* PAGE 2 → 3A */
toPage3ABtn.onclick = () => {
  stopFireworks();
  page2.classList.remove("active");
  page2.classList.add("exit-left");
  page3a.classList.add("active");
};

/* PAGE 3A → 3B */
toStoryBtn.onclick = () => {
  page3a.classList.remove("active");
  page3a.classList.add("exit-left");
  page3b.classList.add("active");

  document.querySelectorAll(".fade").forEach((el, i) => {
    setTimeout(() => el.classList.add("visible"), i * 600);
  });
};

/* PAGE 3B → 2 */
backTo2Btn.onclick = () => {
  page3b.classList.remove("active");
  page3a.classList.remove("exit-left");
  page2.classList.remove("exit-left");
  page2.classList.add("active");
};
document.getElementById("goToMemories").onclick = () => {
    window.location.href = "memories.html";
  };
  