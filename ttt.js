
for (let i = 0; i < 50; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.top = Math.random() * 100 + "vh";
  star.style.left = Math.random() * 100 + "vw";
  star.style.animationDuration = (1 + Math.random() * 2) + "s";
  document.body.appendChild(star);
}


function createLantern() {
  const lantern = document.createElement("div");
  lantern.classList.add("lantern");

  const lanterns = ["🏮", "🎐"];
  lantern.textContent = lanterns[Math.floor(Math.random() * lanterns.length)];

  lantern.style.left = Math.random() * 100 + "vw";
  lantern.style.animationDuration = (4 + Math.random() * 3) + "s";
  document.body.appendChild(lantern);

  setTimeout(() => {
    lantern.remove();
  }, 7000);
}
setInterval(createLantern, 800);


const moon = document.querySelector('.moon');
moon.addEventListener('click', () => {
  launchFireworkFromBottom();
});

function launchFireworkFromBottom() {
  const firework = document.createElement('div');
  firework.classList.add('firework');


  const startX = Math.random() * window.innerWidth;
  const startY = window.innerHeight;

  firework.style.left = `${startX}px`;
  firework.style.top = `${startY}px`;

  document.body.appendChild(firework);

  setTimeout(() => {
    firework.remove();
    explodeAt(startX, startY - 400);
  }, 1000);
}

function explodeAt(x, y) {
  for (let i = 0; i < 20; i++) {
    const explosion = document.createElement('div');
    explosion.classList.add('explosion');
    explosion.style.left = `${x}px`;
    explosion.style.top = `${y}px`;

    const angle = Math.random() * 2 * Math.PI;
    const radius = 80 + Math.random() * 40;
    const offsetX = Math.cos(angle) * radius;
    const offsetY = Math.sin(angle) * radius;

    explosion.style.setProperty('--x', `${offsetX}px`);
    explosion.style.setProperty('--y', `${offsetY}px`);

    explosion.style.backgroundColor = randomColor();

    document.body.appendChild(explosion);

    setTimeout(() => {
      explosion.remove();
    }, 800);
  }
}

function randomColor() {
  const colors = ['#ff0', '#f00', '#0ff', '#0f0', '#f0f', '#fff'];
  return colors[Math.floor(Math.random() * colors.length)];
}
