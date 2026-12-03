// Personalise these settings before sharing the website.
const CONFIG = {
  secretCode: "1234",
  // Replace the quiz questions/options with your own memories if you want.
  quiz: [
    { q: "Where did we first meet?", a: ["College", "A friend's party", "Work", "Online"] },
    { q: "What's my favourite way to spend a weekend?", a: ["Movie marathon", "Trying new food", "Sleeping in", "Adventure outdoors"] },
    { q: "Pick the gift I'd never say no to:", a: ["Flowers", "Books", "Chocolate", "Your time"] }
  ]
};

const pages = [...document.querySelectorAll(".page")];
let currentPage = "welcome";
function goTo(name) {
  const target = document.getElementById(`page-${name}`);
  if (!target) return;
  pages.forEach(p => p.classList.remove("active"));
  target.classList.add("active");
  currentPage = name;
  target.scrollTop = 0;
  if (name === "scratch") setupScratch();
  if (name === "match") startGameTimer();
}
document.querySelectorAll("[data-next]").forEach(btn => btn.addEventListener("click", () => goTo(btn.dataset.next)));

// Falling petals
const leafLayer = document.querySelector(".falling-leaves");
for (let i = 0; i < 24; i++) {
  const leaf = document.createElement("span");
  leaf.className = "leaf";
  leaf.textContent = ["✿", "❀", "♡", "✿"][i % 4];
  leaf.style.left = `${Math.random() * 100}%`;
  leaf.style.animationDuration = `${9 + Math.random() * 12}s`;
  leaf.style.animationDelay = `${-Math.random() * 18}s`;
  leaf.style.fontSize = `${12 + Math.random() * 15}px`;
  leafLayer.appendChild(leaf);
}

// Gift movement / opening
const gift = document.getElementById("giftBox");
gift.addEventListener("click", () => gift.classList.toggle("opened"));
gift.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") gift.click(); });

// Secret keypad
let enteredCode = "";
const dots = [...document.querySelectorAll("#codeDots b")];
const feedback = document.getElementById("codeFeedback");
function updateCode() { dots.forEach((d, i) => d.classList.toggle("filled", i < enteredCode.length)); }
document.getElementById("keypad").addEventListener("click", e => {
  const digit = e.target.closest("[data-digit]");
  if (digit && enteredCode.length < 4) enteredCode += digit.dataset.digit;
  if (e.target.closest("[data-delete]")) enteredCode = enteredCode.slice(0, -1);
  updateCode();
  if (enteredCode.length === 4) {
    if (enteredCode === CONFIG.secretCode) {
      feedback.textContent = "Access granted ♥";
      setTimeout(() => goTo("birthday"), 450);
    } else {
      feedback.textContent = "Oops! Try again.";
      enteredCode = "";
      setTimeout(updateCode, 350);
    }
  } else feedback.textContent = "";
});

// Each balloon reveals its own short birthday message when popped.
let popped = 0;
const balloonButtons = [...document.querySelectorAll(".balloon")];
balloonButtons.forEach((balloon, index) => balloon.addEventListener("click", () => {
  if (balloon.classList.contains("popped")) return;
  balloon.classList.add("popped");
  balloon.disabled = true;
  const note = document.getElementById("balloonMessage");
  note.textContent = balloon.dataset.message;
  note.classList.remove("hidden");
  note.classList.remove("message-pop");
  void note.offsetWidth;
  note.classList.add("message-pop");
  popped++;
  document.getElementById("balloonProgress").textContent = `${balloonButtons.length - popped} balloons left`;
  if (popped === balloonButtons.length) {
    note.textContent = "You are so special, Khushi! ♥";
    document.getElementById("balloonContinue").classList.remove("hidden");
  }
}));

// Five candles: tap each flame to blow it out.
document.querySelectorAll(".candle").forEach(candle => candle.addEventListener("click", () => {
  if (candle.classList.contains("blown")) return;
  candle.classList.remove("lit");
  candle.classList.add("blown");
  candle.querySelector(".flame")?.remove();
  const left = document.querySelectorAll(".candle:not(.blown)").length;
  document.getElementById("candleCount").textContent = `Tap the candles to blow them out · ${left} of 5 left`;
  if (left === 0) {
    document.getElementById("wishGranted").classList.remove("hidden");
    document.getElementById("cutArea").classList.remove("hidden");
    document.getElementById("candleCount").textContent = "All candles are out. Make your wish! ✨";
  }
}));

// Drag the knife across the cake itself, along the visible cutting guide.
const knife = document.getElementById("knife");
const knifeTrack = document.getElementById("knifeTrack");
let dragging = false, knifeStartX = 0, knifeStartLeft = 0, cakeCut = false;
knife.addEventListener("pointerdown", e => {
  if (cakeCut) return;
  dragging = true;
  knifeStartX = e.clientX;
  knifeStartLeft = knife.offsetLeft;
  knife.setPointerCapture(e.pointerId);
});
knife.addEventListener("pointermove", e => {
  if (!dragging || cakeCut) return;
  const max = Math.max(0, knifeTrack.clientWidth - knife.offsetWidth);
  const next = Math.max(0, Math.min(max, knifeStartLeft + e.clientX - knifeStartX));
  knife.style.left = `${next}px`;
  if (next >= max - 5) {
    dragging = false;
    cakeCut = true;
    document.querySelector(".cake").classList.add("cake-cut");
    knife.classList.add("knife-finish");
    setTimeout(() => goTo("slice"), 850);
  }
});
knife.addEventListener("pointerup", () => dragging = false);
knife.addEventListener("pointercancel", () => dragging = false);

// 15 scrapbook placeholders. Add images named memory-01.jpg ... memory-15.jpg in /images.
const scrapbook = document.getElementById("scrapbook");
for (let i = 1; i <= 15; i++) {
  const card = document.createElement("figure");
  card.className = `memory-card memory-${i}`;
  const num = String(i).padStart(2, "0");
  card.innerHTML = `<img src="images/memory-${num}.jpg" alt="Memory ${i}" onerror="this.classList.add('photo-missing')"><span>${["A little moment to remember","One for the scrapbook","A memory close to the heart"][((i-1)%3)]} ♡</span>`;
  scrapbook.appendChild(card);
}
document.getElementById("memoryCount").textContent = "15";

// Letters
const letterTexts = [
  "Khushi, may your days always be filled with reasons to smile, people who value you, and dreams that keep growing. You deserve so many beautiful things. ♥",
  "Some people make ordinary days feel special just by being themselves. You are one of those people. Keep shining exactly as you are. ✨",
  "I hope this year brings you new adventures, peaceful moments, happy surprises, and memories you will want to keep forever. 💗",
  "No matter how busy life gets, I hope you never forget how appreciated you are. Wishing you the happiest birthday and a wonderful year ahead. 🌷"
];
let lettersRead = new Set();
const modal = document.getElementById("letterModal");
document.querySelectorAll(".envelope").forEach(env => env.addEventListener("click", () => {
  const index = Number(env.dataset.letter);
  document.getElementById("letterText").textContent = letterTexts[index];
  modal.classList.remove("hidden");
  env.classList.add("read");
  lettersRead.add(index);
  document.getElementById("letterProgress").textContent = `${lettersRead.size} of 4 letters read`;
  if (lettersRead.size === 4) document.getElementById("letterContinue").classList.remove("hidden");
}));
function closeLetter() { modal.classList.add("hidden"); }
document.getElementById("closeModal").addEventListener("click", closeLetter);
document.getElementById("readLetterDone").addEventListener("click", closeLetter);
modal.addEventListener("click", e => { if (e.target === modal) closeLetter(); });

// Camera
document.getElementById("cameraButton").addEventListener("click", () => {
  document.getElementById("cameraMemory").classList.remove("hidden");
  document.getElementById("cameraContinue").classList.remove("hidden");
  document.getElementById("cameraButton").classList.add("hidden");
});

// Quiz: three questions, any answer advances; no private answer key needed.
let quizIndex = 0;
const answers = document.getElementById("answers");
function renderQuiz() {
  const item = CONFIG.quiz[quizIndex];
  document.getElementById("questionNumber").textContent = `Question ${quizIndex + 1} of 3`;
  document.getElementById("questionText").textContent = item.q;
  [...document.querySelectorAll("#quizDots i")].forEach((dot, i) => dot.classList.toggle("current", i === quizIndex));
  answers.innerHTML = "";
  item.a.forEach((choice, i) => {
    const b = document.createElement("button");
    b.className = "answer";
    b.innerHTML = `<b>${String.fromCharCode(65+i)}</b>${choice}`;
    b.addEventListener("click", () => {
      answers.querySelectorAll(".answer").forEach(x => x.classList.remove("selected"));
      b.classList.add("selected");
      setTimeout(() => {
        if (quizIndex < 2) { quizIndex++; renderQuiz(); }
        else {
          document.getElementById("quizContinue").classList.remove("hidden");
          document.getElementById("questionNumber").textContent = "You completed the quiz!";
        }
      }, 350);
    });
    answers.appendChild(b);
  });
}
renderQuiz();

// Matching game
const symbols = ["🎉","🎂","💌","🎁","🎈","🥳"];
let deck = [], firstCard = null, lockBoard = false, matches = 0, moves = 0, hintCount = 3, gameSeconds = 0, timerId = null;
const game = document.getElementById("memoryGame");
function shuffle(a) { for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function makeGame() {
  clearInterval(timerId); timerId = null; gameSeconds = 0; matches = 0; moves = 0; hintCount = 3; firstCard = null; lockBoard = false;
  deck = shuffle([...symbols, ...symbols]);
  document.getElementById("moves").textContent = "0";
  document.getElementById("hints").textContent = "3";
  document.getElementById("gameTime").textContent = "0:00";
  document.getElementById("matchStatus").textContent = "Find all 6 matching pairs to continue.";
  document.getElementById("matchContinue").classList.add("hidden");
  game.innerHTML = "";
  deck.forEach((symbol, index) => {
    const card = document.createElement("button");
    card.className = "game-card";
    card.dataset.symbol = symbol;
    card.dataset.index = index;
    card.setAttribute("aria-label", "Face-down memory card");
    card.addEventListener("click", () => flipCard(card));
    game.appendChild(card);
  });
}
function startGameTimer() {
  if (!timerId && matches < 6) timerId = setInterval(() => {
    gameSeconds++;
    document.getElementById("gameTime").textContent = `${Math.floor(gameSeconds/60)}:${String(gameSeconds%60).padStart(2,"0")}`;
  },1000);
}
function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;
  card.classList.add("flipped"); card.textContent = card.dataset.symbol;
  if (!firstCard) { firstCard = card; return; }
  moves++; document.getElementById("moves").textContent = moves;
  if (firstCard.dataset.symbol === card.dataset.symbol) {
    firstCard.classList.add("matched"); card.classList.add("matched");
    firstCard = null; matches++;
    if (matches === 6) {
      clearInterval(timerId);
      document.getElementById("matchStatus").textContent = "All matched — great memory! 🎉";
      document.getElementById("matchContinue").classList.remove("hidden");
    }
  } else {
    lockBoard = true; const old = firstCard; firstCard = null;
    setTimeout(() => { old.classList.remove("flipped"); card.classList.remove("flipped"); old.textContent = ""; card.textContent = ""; lockBoard = false; }, 850);
  }
}
document.getElementById("restartGame").addEventListener("click", makeGame);
document.getElementById("hintButton").addEventListener("click", () => {
  if (hintCount <= 0 || matches === 6) return;
  hintCount--; document.getElementById("hints").textContent = hintCount;
  const unmatched = [...game.querySelectorAll(".game-card:not(.matched)")];
  unmatched.slice(0,2).forEach(c => { c.classList.add("flipped"); c.textContent = c.dataset.symbol; });
  setTimeout(() => unmatched.slice(0,2).forEach(c => { if(!c.classList.contains("matched")){c.classList.remove("flipped");c.textContent="";} }), 900);
});
makeGame();

// Scratch card canvas
let scratchReady = false, scratching = false, scratchedPixels = 0;
function setupScratch() {
  if (scratchReady) return;
  const canvas = document.getElementById("scratchCanvas"), ctx = canvas.getContext("2d");
  ctx.fillStyle = "#c9a96b"; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#fff0d4"; ctx.font = "bold 38px Georgia"; ctx.textAlign = "center";
  ctx.fillText("Scratch Here",300,170);
  ctx.font = "28px Georgia"; ctx.fillText("♥  ♥  ♥",300,220);
  ctx.globalCompositeOperation = "destination-out";
  function point(e) {
    const rect = canvas.getBoundingClientRect();
    return {x:(e.clientX-rect.left)*canvas.width/rect.width,y:(e.clientY-rect.top)*canvas.height/rect.height};
  }
  function scratch(e) {
    if (!scratching) return;
    const p=point(e); ctx.beginPath(); ctx.arc(p.x,p.y,27,0,Math.PI*2); ctx.fill();
    scratchedPixels += 1;
    if (scratchedPixels > 24) {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      document.getElementById("scratchProgress").textContent = "Surprise revealed! 💝";
      document.getElementById("scratchContinue").classList.remove("hidden");
    }
  }
  canvas.addEventListener("pointerdown",e=>{scratching=true;canvas.setPointerCapture(e.pointerId);scratch(e);});
  canvas.addEventListener("pointermove",scratch);
  canvas.addEventListener("pointerup",()=>scratching=false);
  canvas.addEventListener("pointercancel",()=>scratching=false);
  scratchReady = true;
}

// Final heart
document.getElementById("finalHeart").addEventListener("click", () => {
  const heart = document.getElementById("finalHeart");
  heart.classList.add("fly");
  setTimeout(() => {
    heart.classList.add("hidden");
    document.querySelector("#page-final > .small-copy").classList.add("hidden");
    document.getElementById("finalMessage").classList.remove("hidden");
  }, 950);
});

// Optional music file: add music/birthday-song.mp3 and set audio source below.
// Browser audio needs a user tap before it can play.
const audio = document.getElementById("birthdayAudio");
audio.src = "music/birthday-song.mp3";
let musicOn = false;
document.getElementById("musicToggle").addEventListener("click", async () => {
  try {
    if (!musicOn) { await audio.play(); musicOn = true; document.getElementById("musicToggle").textContent = "Ⅱ"; }
    else { audio.pause(); musicOn = false; document.getElementById("musicToggle").textContent = "♫"; }
  } catch { alert("Add your own MP3 file at music/birthday-song.mp3 to enable music."); }
});
