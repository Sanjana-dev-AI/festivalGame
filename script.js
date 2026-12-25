const festivals = [
  {
    id: "chhath",
    name: "Chhath Puja",
    icon: "🌅",
    game: "Arghya Catch",
    scene: "river",
    actor: "🧺",
    accent: "#ffc66d",
    sky: ["#332754", "#ed9364"],
    ground: "#17606a",
    description: "Guide your basket along the riverbank. Gather diyas and prasad before the sun sets.",
    tip: "Catch 🪔 diyas and 🍌 fruit. Move with “बायें / बाएं” or “दायें / दाएं”. Avoid 🧨 crackers.",
    greeting: "छठ पूजा की शुभकामनाएं! बायें या दायें बोलकर टोकरी चलाइए।",
    collectibles: [
      { icon: "🪔", points: 10, name: "diya" },
      { icon: "🍌", points: 5, name: "fruit" },
      { icon: "🥥", points: 5, name: "coconut" },
    ],
    hazard: "🧨",
    language: "hi-IN",
  },
  {
    id: "lohri",
    name: "Lohri",
    icon: "🔥",
    game: "Bonfire Bounce",
    scene: "bonfire",
    actor: "🧺",
    accent: "#ffbd69",
    sky: ["#19244a", "#a94e54"],
    ground: "#684231",
    description: "Celebrate around the bonfire and scoop up winter treats as they fly by.",
    tip: "Catch 🥜 peanuts, 🍿 popcorn and 🍬 sweets. Dodge the hot sparks!",
    greeting: "The bonfire is glowing! Catch the treats and keep dancing.",
    collectibles: [
      { icon: "🥜", points: 10, name: "peanuts" },
      { icon: "🍿", points: 5, name: "popcorn" },
      { icon: "🍬", points: 5, name: "sweets" },
    ],
    hazard: "✨",
  },
  {
    id: "pongal",
    name: "Pongal",
    icon: "🌾",
    game: "Harvest Hop",
    scene: "harvest",
    actor: "🧺",
    accent: "#ffd36f",
    sky: ["#51324c", "#e98655"],
    ground: "#597a3c",
    description: "Bring in the harvest by catching fresh grain, sugarcane and sweet pongal.",
    tip: "Catch 🌾 grain, 🌿 sugarcane and 🍚 pongal. Watch out for rolling stones.",
    greeting: "Happy Pongal! Gather the harvest and share the joy.",
    collectibles: [
      { icon: "🌾", points: 10, name: "grain" },
      { icon: "🌿", points: 5, name: "sugarcane" },
      { icon: "🍚", points: 5, name: "pongal" },
    ],
    hazard: "🪨",
  },
  {
    id: "bihu",
    name: "Bohag Bihu",
    icon: "🥁",
    game: "Bihu Beats",
    scene: "bihu",
    actor: "🧺",
    accent: "#9ce08c",
    sky: ["#18374d", "#55a878"],
    ground: "#366a45",
    description: "Welcome spring in Assam—gather bright flowers and festive music notes.",
    tip: "Catch 🌸 flowers, 🎵 music and 🌱 fresh shoots. Avoid the drifting clouds.",
    greeting: "Rongali Bihu greetings! Let the spring celebration begin.",
    collectibles: [
      { icon: "🌸", points: 10, name: "flower" },
      { icon: "🎵", points: 5, name: "music note" },
      { icon: "🌱", points: 5, name: "fresh shoot" },
    ],
    hazard: "☁️",
  },
  {
    id: "hornbill",
    name: "Hornbill Festival",
    icon: "🪶",
    game: "Hornbill Hunt",
    scene: "mountains",
    actor: "🧺",
    accent: "#f7ad72",
    sky: ["#1b3853", "#9d6570"],
    ground: "#385b50",
    description: "Celebrate Nagaland's mountain gathering by collecting festival keepsakes.",
    tip: "Catch 🪶 feathers, 🥁 drumbeats and 📿 beads. Steer clear of rocky paths.",
    greeting: "Welcome to the Hornbill Festival! Collect the keepsakes.",
    collectibles: [
      { icon: "🪶", points: 10, name: "feather" },
      { icon: "🥁", points: 5, name: "drumbeat" },
      { icon: "📿", points: 5, name: "beads" },
    ],
    hazard: "🪨",
  },
  {
    id: "hemis",
    name: "Hemis Festival",
    icon: "🏔️",
    game: "Himalayan Glow",
    scene: "mountains",
    actor: "🧺",
    accent: "#a9d8ff",
    sky: ["#182c55", "#667fb1"],
    ground: "#435d71",
    description: "Carry warm light through the high mountains and gather festival flowers.",
    tip: "Catch 🪷 lotus flowers, 🏮 lanterns and 🌼 blossoms. Avoid snow clouds.",
    greeting: "Welcome to the Hemis Festival. Carry the light through the mountains.",
    collectibles: [
      { icon: "🪷", points: 10, name: "lotus" },
      { icon: "🏮", points: 5, name: "lantern" },
      { icon: "🌼", points: 5, name: "blossom" },
    ],
    hazard: "☁️",
  },
  {
    id: "rath-yatra",
    name: "Rath Yatra",
    icon: "🛞",
    game: "Chariot Trail",
    scene: "chariot",
    actor: "🛞",
    accent: "#ffc66d",
    sky: ["#39305d", "#e18b61"],
    ground: "#77513d",
    description: "Follow the parade route and collect flowers and offerings along the way.",
    tip: "Catch 🌼 flowers, 🥥 offerings and 🎊 decorations. Avoid the road blocks.",
    greeting: "The Rath Yatra parade is on its way! Gather the offerings.",
    collectibles: [
      { icon: "🌼", points: 10, name: "flower" },
      { icon: "🥥", points: 5, name: "offering" },
      { icon: "🎊", points: 5, name: "decoration" },
    ],
    hazard: "🪨",
  },
  {
    id: "ganesh",
    name: "Ganesh Chaturthi",
    icon: "🍬",
    game: "Modak Mania",
    scene: "pandal",
    actor: "🧺",
    accent: "#ffc77b",
    sky: ["#51284e", "#d66565"],
    ground: "#67405e",
    description: "Gather modaks and flower offerings as the neighborhood comes together.",
    tip: "Catch 🥟 modaks, 🌺 flowers and 🍃 leaves. Avoid the crackers.",
    greeting: "Welcome to Modak Mania! Collect the festive treats.",
    collectibles: [
      { icon: "🥟", points: 10, name: "modak" },
      { icon: "🌺", points: 5, name: "flower" },
      { icon: "🍃", points: 5, name: "leaf" },
    ],
    hazard: "🧨",
  },
  {
    id: "durga-puja",
    name: "Durga Puja",
    icon: "🌺",
    game: "Pandal Parade",
    scene: "pandal",
    actor: "🧺",
    accent: "#ff9ab1",
    sky: ["#38234e", "#b25269"],
    ground: "#654253",
    description: "Wander through glowing pandals and collect petals, lamps and dhak beats.",
    tip: "Catch 🌺 petals, 🪔 lamps and 🥁 dhak beats. Dodge clouds of smoke.",
    greeting: "Shubho Durga Puja! Follow the lights through the pandals.",
    collectibles: [
      { icon: "🌺", points: 10, name: "petal" },
      { icon: "🪔", points: 5, name: "lamp" },
      { icon: "🥁", points: 5, name: "dhak beat" },
    ],
    hazard: "☁️",
  },
  {
    id: "diwali",
    name: "Diwali",
    icon: "🪔",
    game: "Diya Dash",
    scene: "lights",
    actor: "🧺",
    accent: "#ffd078",
    sky: ["#201b51", "#75446e"],
    ground: "#493454",
    description: "Race through a lantern-lit night, catching diyas and sweets to brighten the way.",
    tip: "Catch 🪔 diyas, 🍬 sweets and 🌼 flowers. Dodge the crackers!",
    greeting: "Happy Diwali! Catch the lights and brighten the night.",
    collectibles: [
      { icon: "🪔", points: 10, name: "diya" },
      { icon: "🍬", points: 5, name: "sweet" },
      { icon: "🌼", points: 5, name: "flower" },
    ],
    hazard: "🧨",
  },
  {
    id: "baisakhi",
    name: "Baisakhi",
    icon: "🌻",
    game: "Golden Harvest",
    scene: "harvest",
    actor: "🧺",
    accent: "#ffd578",
    sky: ["#2f3156", "#d68a51"],
    ground: "#8a743d",
    description: "Collect the golden harvest and keep the Baisakhi celebration going.",
    tip: "Catch 🌾 wheat, 🌻 flowers and 🍎 fruit. Look out for field stones.",
    greeting: "Happy Baisakhi! Bring in the golden harvest.",
    collectibles: [
      { icon: "🌾", points: 10, name: "wheat" },
      { icon: "🌻", points: 5, name: "flower" },
      { icon: "🍎", points: 5, name: "fruit" },
    ],
    hazard: "🪨",
  },
  {
    id: "vishu",
    name: "Vishu",
    icon: "🌼",
    game: "Vishu Kani",
    scene: "flower",
    actor: "🧺",
    accent: "#ffe083",
    sky: ["#293254", "#d3905f"],
    ground: "#537144",
    description: "Gather golden blossoms and bright fruits for a joyful Vishu morning.",
    tip: "Catch 🌼 golden flowers, 🥭 fruit and 🪙 coins. Avoid the falling leaves.",
    greeting: "Happy Vishu! Gather golden flowers for a bright new year.",
    collectibles: [
      { icon: "🌼", points: 10, name: "flower" },
      { icon: "🥭", points: 5, name: "fruit" },
      { icon: "🪙", points: 5, name: "coin" },
    ],
    hazard: "🍂",
  },
  {
    id: "holi",
    name: "Holi",
    icon: "🎨",
    game: "Gulal Rush",
    scene: "colors",
    actor: "🧺",
    accent: "#f3a5ff",
    sky: ["#342459", "#bf5a91"],
    ground: "#63456e",
    description: "Zip through a burst of spring colors and collect gulal and flower petals.",
    tip: "Catch 🎨 gulal, 🌸 petals and 💧 color drops. Avoid the dark powder clouds.",
    greeting: "Happy Holi! Catch the colors and spread the joy.",
    collectibles: [
      { icon: "🎨", points: 10, name: "gulal" },
      { icon: "🌸", points: 5, name: "petal" },
      { icon: "💧", points: 5, name: "color drop" },
    ],
    hazard: "☁️",
  },
  {
    id: "onam",
    name: "Onam",
    icon: "🚣",
    game: "Pookalam Paddle",
    scene: "boat",
    actor: "🚣",
    accent: "#ffcf76",
    sky: ["#20435b", "#69a988"],
    ground: "#1d686a",
    description: "Paddle the backwaters and collect flowers for a bright pookalam.",
    tip: "Catch 🌼 flowers, 🍃 leaves and 🥥 coconuts. Steer around the rocks.",
    greeting: "Onam wishes! Paddle the backwaters and gather flowers.",
    collectibles: [
      { icon: "🌼", points: 10, name: "flower" },
      { icon: "🍃", points: 5, name: "leaf" },
      { icon: "🥥", points: 5, name: "coconut" },
    ],
    hazard: "🪨",
  },
];

const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
if (!context) throw new Error("Festival Arcade could not create the game canvas.");

const ui = {
  festivalList: document.querySelector("#festival-list"),
  gamePanel: document.querySelector("#game-panel"),
  festivalKicker: document.querySelector("#festival-kicker"),
  title: document.querySelector("#game-title"),
  description: document.querySelector("#game-description"),
  score: document.querySelector("#score"),
  time: document.querySelector("#time"),
  lives: document.querySelector("#lives"),
  level: document.querySelector("#level"),
  best: document.querySelector("#best-score"),
  overlay: document.querySelector("#game-overlay"),
  overlayIcon: document.querySelector("#overlay-icon"),
  overlayKicker: document.querySelector("#overlay-kicker"),
  overlayTitle: document.querySelector("#overlay-title"),
  overlayCopy: document.querySelector("#overlay-copy"),
  overlayAction: document.querySelector("#overlay-action"),
  message: document.querySelector("#game-message"),
  tip: document.querySelector("#game-tip"),
  voiceStatus: document.querySelector("#voice-status"),
  voiceLanguage: document.querySelector("#voice-language"),
  voiceToggle: document.querySelector("#voice-toggle"),
  helpButton: document.querySelector("#help-button"),
};

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const bestScores = new Map();
const keys = { left: false, right: false };
let activeFestival = festivals[0];
let playerX = WIDTH / 2;
let score = 0;
let seconds = 45;
let lives = 3;
let level = 1;
let elapsed = 0;
let spawnElapsed = 0;
let lastFrame = 0;
let running = false;
let animationFrame = 0;
let objects = [];
let particles = [];
let recognition = null;
let voiceListening = false;

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = ui.voiceLanguage.value;
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function updateHud() {
  ui.score.textContent = String(score);
  ui.time.textContent = String(seconds);
  ui.lives.textContent = String(lives);
  ui.level.textContent = String(level);
  ui.best.textContent = String(bestScores.get(activeFestival.id) || 0);
}

function drawScene() {
  const sky = context.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, activeFestival.sky[0]);
  sky.addColorStop(0.66, activeFestival.sky[1]);
  sky.addColorStop(1, activeFestival.ground);
  context.fillStyle = sky;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  const sunGlow = context.createRadialGradient(690, 130, 8, 690, 130, 160);
  sunGlow.addColorStop(0, "rgba(255,235,174,.42)");
  sunGlow.addColorStop(1, "rgba(255,220,170,0)");
  context.fillStyle = sunGlow;
  context.fillRect(500, 0, 380, 300);
  context.globalAlpha = 0.66;
  context.fillStyle = activeFestival.accent;
  context.beginPath();
  context.arc(720, 128, 39, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  for (let index = 0; index < 38; index += 1) {
    const starX = (index * 173 + 37) % WIDTH;
    const starY = (index * 83 + 15) % 205;
    context.globalAlpha = index % 4 === 0 ? 0.68 : 0.28;
    context.fillStyle = "#fff4d8";
    context.beginPath();
    context.arc(starX, starY, index % 6 === 0 ? 2 : 1, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;

  drawLandmarks();
  drawForeground();
}

function drawLandmarks() {
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "52px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";

  if (activeFestival.scene === "river") {
    context.font = "56px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🛕", 110, 309);
    context.fillText("🌴", 850, 304);
    context.fillText("🥥", 776, 319);
  } else if (activeFestival.scene === "bonfire") {
    context.fillText("🏠", 155, 315);
    context.fillText("🔥", 477, 344);
    context.fillText("🏠", 815, 316);
  } else if (activeFestival.scene === "harvest") {
    context.fillText("🌾", 116, 324);
    context.fillText("🌾", 845, 313);
    context.fillText("🏺", 480, 333);
  } else if (activeFestival.scene === "bihu") {
    context.fillText("🎋", 135, 324);
    context.fillText("🥁", 814, 326);
    context.fillText("🌱", 480, 328);
  } else if (activeFestival.scene === "mountains") {
    context.font = "94px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🏔️", 175, 300);
    context.fillText("🏔️", 780, 300);
    context.font = "43px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText(activeFestival.id === "hemis" ? "🛕" : "🏘️", 480, 330);
  } else if (activeFestival.scene === "chariot") {
    context.font = "57px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🏛️", 140, 320);
    context.fillText("🛞", 480, 330);
    context.fillText("🏛️", 820, 320);
  } else if (activeFestival.scene === "pandal") {
    context.font = "65px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🏮", 145, 317);
    context.fillText("🎪", 480, 314);
    context.fillText("🏮", 815, 317);
  } else if (activeFestival.scene === "lights") {
    context.font = "64px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🏠", 150, 319);
    context.fillText("🏠", 810, 318);
    context.font = "36px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🪔", 205, 365);
    context.fillText("🪔", 755, 365);
  } else if (activeFestival.scene === "colors") {
    const colors = ["#fc7a9c", "#ffc867", "#8ce1ba", "#91c7ff"];
    colors.forEach((color, index) => {
      context.globalAlpha = 0.24;
      context.fillStyle = color;
      context.beginPath();
      context.arc(150 + index * 205, 262 + (index % 2) * 30, 55 + (index % 3) * 9, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  } else if (activeFestival.scene === "boat") {
    context.font = "61px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    context.fillText("🌴", 135, 313);
    context.fillText("🌴", 829, 311);
    context.fillText("⛵", 490, 342);
  } else if (activeFestival.scene === "flower") {
    context.fillText("🌿", 150, 323);
    context.fillText("🌼", 810, 320);
    context.fillText("🪔", 480, 329);
  }
}

function drawForeground() {
  const isWater = activeFestival.scene === "river" || activeFestival.scene === "boat";
  context.fillStyle = isWater ? "rgba(15, 83, 100, .72)" : "rgba(28, 34, 47, .28)";
  context.fillRect(0, 365, WIDTH, HEIGHT - 365);

  if (isWater) {
    context.strokeStyle = "rgba(173, 236, 220, .45)";
    context.lineWidth = 2;
    for (let row = 0; row < 7; row += 1) {
      context.beginPath();
      for (let x = 0; x <= WIDTH; x += 24) {
        const y = 390 + row * 18 + Math.sin(x / 54 + row) * 4;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    }
  } else {
    context.strokeStyle = "rgba(255, 229, 171, .18)";
    context.lineWidth = 2;
    for (let row = 0; row < 4; row += 1) {
      context.beginPath();
      context.moveTo(0, 389 + row * 27);
      context.lineTo(WIDTH, 389 + row * 27);
      context.stroke();
    }
  }
}

function drawObject(item) {
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "36px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
  context.shadowColor = item.isHazard ? "#ff687d" : activeFestival.accent;
  context.shadowBlur = 17;
  context.fillText(item.icon, item.x, item.y);
  context.restore();
}

function drawPlayer() {
  const playerY = HEIGHT - 58;
  context.save();
  context.fillStyle = "rgba(16, 19, 38, .32)";
  context.beginPath();
  context.ellipse(playerX, playerY + 27, 38, 9, 0, 0, Math.PI * 2);
  context.fill();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "52px 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
  context.shadowColor = "rgba(8, 10, 25, .6)";
  context.shadowBlur = 9;
  context.fillText(activeFestival.actor, playerX, playerY);
  context.restore();
  canvas.dataset.playerX = String(Math.round(playerX));
}

function drawParticles() {
  for (const particle of particles) {
    context.globalAlpha = Math.max(0, particle.life / 24);
    context.fillStyle = particle.color;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}

function draw() {
  drawScene();
  for (const item of objects) drawObject(item);
  drawParticles();
  drawPlayer();
}

function spawnItem() {
  const isHazard = Math.random() < 0.2;
  const collectible = activeFestival.collectibles[
    Math.floor(Math.random() * activeFestival.collectibles.length)
  ];
  objects.push({
    x: 45 + Math.random() * (WIDTH - 90),
    y: -30,
    speed: 155 + Math.random() * 40 + (level - 1) * 17,
    icon: isHazard ? activeFestival.hazard : collectible.icon,
    points: collectible.points,
    name: isHazard ? "hazard" : collectible.name,
    isHazard,
  });
}

function burst(x, y, color) {
  for (let index = 0; index < 10; index += 1) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 150,
      vy: (Math.random() - 0.5) * 130,
      life: 0.35 + Math.random() * 0.25,
      radius: 2 + Math.random() * 3,
      color,
    });
  }
}

function showOverlay(title, copy, buttonText, kicker) {
  ui.overlayTitle.textContent = title;
  ui.overlayCopy.textContent = copy;
  ui.overlayAction.textContent = buttonText;
  ui.overlayKicker.textContent = kicker;
  ui.overlay.hidden = false;
  canvas.dataset.status = "ready";
}

function startGame() {
  if (running) return;
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  score = 0;
  seconds = 45;
  lives = 3;
  level = 1;
  elapsed = 0;
  spawnElapsed = 0;
  lastFrame = 0;
  playerX = WIDTH / 2;
  objects = [];
  particles = [];
  running = true;
  ui.overlay.hidden = true;
  ui.message.textContent = `${activeFestival.name} is on! Collect the treasures.`;
  canvas.dataset.status = "playing";
  updateHud();
  speak(activeFestival.greeting);
  canvas.focus({ preventScroll: true });
  animationFrame = window.requestAnimationFrame(gameLoop);
}

function finishGame() {
  if (!running) return;
  running = false;
  window.cancelAnimationFrame(animationFrame);
  const isNewBest = score > (bestScores.get(activeFestival.id) || 0);
  if (isNewBest) bestScores.set(activeFestival.id, score);
  updateHud();
  ui.message.textContent = lives === 0
    ? "That round is over—choose a festival or give it another go."
    : "Round complete! Your festival adventure is ready for another run.";
  showOverlay(
    lives === 0 ? "Keep the celebration going!" : "Beautifully played!",
    `${activeFestival.game} score: ${score}. ${isNewBest ? "A new festival best!" : "Ready for another round?"}`,
    "Play again",
    `${activeFestival.name.toUpperCase()} · ROUND COMPLETE`,
  );
  draw();
  speak(lives === 0 ? "Good try! Let's play again." : "Wonderful! Your festival round is complete.");
}

function gameLoop(timestamp) {
  if (!running) return;
  const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
  lastFrame = timestamp;
  elapsed += delta;
  spawnElapsed += delta;

  const nextSecond = Math.max(0, Math.ceil(45 - elapsed));
  if (nextSecond !== seconds) {
    seconds = nextSecond;
    updateHud();
  }
  if (seconds <= 0) {
    finishGame();
    return;
  }

  if (keys.left) playerX -= 370 * delta;
  if (keys.right) playerX += 370 * delta;
  playerX = Math.max(42, Math.min(WIDTH - 42, playerX));

  const spawnDelay = Math.max(0.38, 0.88 - (level - 1) * 0.055);
  while (spawnElapsed >= spawnDelay) {
    spawnElapsed -= spawnDelay;
    spawnItem();
  }

  const playerY = HEIGHT - 58;
  for (let index = objects.length - 1; index >= 0; index -= 1) {
    const item = objects[index];
    item.y += item.speed * delta;
    if (item.y >= playerY - 28 && item.y <= playerY + 28 && Math.abs(item.x - playerX) < 43) {
      if (item.isHazard) {
        lives -= 1;
        ui.message.textContent = `Careful! You lost a life to ${item.icon}.`;
        burst(item.x, item.y, "#ff7383");
      } else {
        score += item.points;
        ui.message.textContent = `${item.name[0].toUpperCase()}${item.name.slice(1)} collected! +${item.points}`;
        burst(item.x, item.y, activeFestival.accent);
        if (score >= level * 100) {
          level += 1;
          speak(`Level ${level}! Keep going.`);
          ui.message.textContent = `Level ${level} unlocked! Keep collecting.`;
        }
      }
      objects.splice(index, 1);
      updateHud();
      if (lives <= 0) {
        lives = 0;
        updateHud();
        finishGame();
        return;
      }
    } else if (item.y > HEIGHT + 35) {
      objects.splice(index, 1);
    }
  }

  for (const particle of particles) {
    particle.x += particle.vx * delta;
    particle.y += particle.vy * delta;
    particle.life -= delta;
  }
  particles = particles.filter((particle) => particle.life > 0);
  draw();
  animationFrame = window.requestAnimationFrame(gameLoop);
}

function stopVoice() {
  if (recognition) {
    recognition.onend = null;
    recognition.onerror = null;
    recognition.onresult = null;
    recognition.stop();
    recognition = null;
  }
  voiceListening = false;
  ui.voiceToggle.setAttribute("aria-pressed", "false");
  ui.voiceToggle.textContent = "🎙 Enable voice";
}

function chooseFestival(festival) {
  if (running) {
    running = false;
    window.cancelAnimationFrame(animationFrame);
  }
  stopVoice();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  activeFestival = festival;
  playerX = WIDTH / 2;
  score = 0;
  seconds = 45;
  lives = 3;
  level = 1;
  objects = [];
  particles = [];
  document.documentElement.style.setProperty("--accent", festival.accent);
  ui.festivalKicker.textContent = `${festival.icon} NOW PLAYING · ${festival.name.toUpperCase()}`;
  ui.title.textContent = festival.game;
  ui.description.textContent = festival.description;
  ui.tip.textContent = festival.tip;
  ui.voiceLanguage.value = festival.language || "en-IN";
  ui.voiceStatus.textContent = festival.id === "chhath"
    ? "Hindi voice is ready. You can also switch to English."
    : "Use ← →, A / D, touch buttons, or enable voice.";
  canvas.setAttribute("aria-label", `${festival.name}: ${festival.game} game`);
  canvas.dataset.scene = festival.scene;
  for (const button of ui.festivalList.querySelectorAll(".festival-button")) {
    button.setAttribute("aria-pressed", String(button.dataset.festival === festival.id));
  }
  updateHud();
  showOverlay(
    `Ready for ${festival.game}?`,
    festival.description,
    "Start game",
    festival.name.toUpperCase(),
  );
  ui.message.textContent = `Catch ${festival.collectibles[0].name} and festival treasures.`;
  draw();

  if (window.matchMedia("(max-width: 900px)").matches) {
    const gamePanelBounds = ui.gamePanel.getBoundingClientRect();
    const stickyHeaderBottom = document.querySelector(".topbar").getBoundingClientRect().bottom;
    if (gamePanelBounds.top < stickyHeaderBottom || gamePanelBounds.bottom > window.innerHeight) {
      ui.gamePanel.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }
  }
}

function movePlayer(direction) {
  if (!running) return;
  playerX = Math.max(42, Math.min(WIDTH - 42, playerX + direction * 92));
  draw();
}

function listenForVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    ui.voiceStatus.textContent = "Voice recognition is unavailable in this browser. Use the buttons or arrow keys.";
    return;
  }
  if (voiceListening) {
    stopVoice();
    ui.voiceStatus.textContent = "Voice control is off.";
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = ui.voiceLanguage.value;
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.onstart = () => {
    voiceListening = true;
    ui.voiceToggle.setAttribute("aria-pressed", "true");
    ui.voiceToggle.textContent = "🎙 Voice on";
    ui.voiceStatus.textContent = `Listening in ${ui.voiceLanguage.selectedOptions[0].text}. Say left, right, start, or stop.`;
  };
  recognition.onresult = (event) => {
    const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
    ui.voiceStatus.textContent = `Heard: “${transcript}”`;
    if (transcript.includes("left") || transcript.includes("बाय") || transcript.includes("बाएं")) {
      movePlayer(-1);
    } else if (transcript.includes("right") || transcript.includes("दाय") || transcript.includes("दाएं")) {
      movePlayer(1);
    } else if (transcript.includes("start") || transcript.includes("शुरू")) {
      startGame();
    } else if (transcript.includes("stop") || transcript.includes("रुक")) {
      if (running) finishGame();
    } else if (transcript.includes("help") || transcript.includes("मदद")) {
      speak(activeFestival.tip);
    }
  };
  recognition.onerror = (event) => {
    const message = event.error === "not-allowed"
      ? "Microphone permission was denied. Allow it in your browser settings."
      : `Voice input issue: ${event.error}. Check your microphone and try again.`;
    ui.voiceStatus.textContent = message;
  };
  recognition.onend = () => {
    recognition = null;
    voiceListening = false;
    ui.voiceToggle.setAttribute("aria-pressed", "false");
    ui.voiceToggle.textContent = "🎙 Enable voice";
  };
  try {
    recognition.start();
  } catch (error) {
    recognition = null;
    voiceListening = false;
    ui.voiceStatus.textContent = `Could not start voice input: ${error.message}`;
  }
}

for (const festival of festivals) {
  const button = document.createElement("button");
  button.className = "festival-button";
  button.type = "button";
  button.dataset.festival = festival.id;
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = `<span class="festival-icon" aria-hidden="true">${festival.icon}</span><span class="festival-label">${festival.name}</span>`;
  button.addEventListener("click", () => chooseFestival(festival));
  ui.festivalList.append(button);
}

ui.overlayAction.addEventListener("click", startGame);
document.querySelector("#move-left").addEventListener("click", () => movePlayer(-1));
document.querySelector("#move-right").addEventListener("click", () => movePlayer(1));
ui.voiceToggle.addEventListener("click", listenForVoice);
ui.helpButton.addEventListener("click", () => speak(activeFestival.tip));
ui.voiceLanguage.addEventListener("change", () => {
  if (voiceListening) stopVoice();
  ui.voiceStatus.textContent = `Voice language: ${ui.voiceLanguage.selectedOptions[0].text}.`;
});

document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLElement && event.target.closest("button, select")) return;
  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    event.preventDefault();
    keys.left = true;
  } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    event.preventDefault();
    keys.right = true;
  } else if (event.key === " " && !running && !ui.overlay.hidden) {
    event.preventDefault();
    startGame();
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") keys.left = false;
  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") keys.right = false;
});

canvas.addEventListener("pointerdown", (event) => {
  if (!running) return;
  const bounds = canvas.getBoundingClientRect();
  playerX = ((event.clientX - bounds.left) / bounds.width) * WIDTH;
  playerX = Math.max(42, Math.min(WIDTH - 42, playerX));
  canvas.focus({ preventScroll: true });
  draw();
});

window.addEventListener("blur", () => {
  keys.left = false;
  keys.right = false;
});

chooseFestival(festivals[0]);
