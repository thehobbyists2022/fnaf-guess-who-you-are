var AudioContext = window.AudioContext || window.webkitAudioContext;

var BASE = "FNaF Game Characters/";
var F1 = "Five nights at Freddy 1 Game/";
var F2 = "Five nights at Freddy 2 Game/";

var CHARS = [
  {id:"abby",name:"Abby Schmidt",folder:F1,file:"Abby Schmidt.png",brave:2,morality:5,mystery:2,humor:4,sociable:4,classic:3},
  {id:"auntjane",name:"Aunt Jane",folder:F1,file:"Aunt Jane.png",brave:1,morality:2,mystery:1,humor:2,sociable:3,classic:3},
  {id:"bonnie",name:"Bonnie",folder:F1,file:"Bonnie.png",brave:4,morality:3,mystery:4,humor:3,sociable:3,classic:5},
  {id:"chica",name:"Chica",folder:F1,file:"Chica.png",brave:3,morality:3,mystery:3,humor:4,sociable:4,classic:5},
  {id:"foxy",name:"Foxy",folder:F1,file:"Foxy.png",brave:5,morality:3,mystery:4,humor:3,sociable:2,classic:5},
  {id:"freddy",name:"Freddy Fazbear",folder:F1,file:"Freddy Fazbear.png",brave:4,morality:4,mystery:3,humor:2,sociable:5,classic:5},
  {id:"garrett",name:"Garrett Schmidt",folder:F1,file:"Garrett Schmidt.png",brave:2,morality:5,mystery:3,humor:3,sociable:3,classic:3},
  {id:"golden",name:"Golden Freddy",folder:F1,file:"Golden Freddy.png",brave:1,morality:4,mystery:5,humor:1,sociable:1,classic:5},
  {id:"jeff",name:"Jeff",folder:F1,file:"Jeff.png",brave:1,morality:3,mystery:1,humor:4,sociable:4,classic:3},
  {id:"maxine",name:"Maxine",folder:F1,file:"Maxine.png",brave:1,morality:4,mystery:2,humor:3,sociable:3,classic:3},
  {id:"mike",name:"Mike Schmidt",folder:F1,file:"Mike Schmidt.png",brave:5,morality:5,mystery:2,humor:2,sociable:2,classic:3},
  {id:"springtrap",name:"Spring Trap",folder:F1,file:"Spring Trap.png",brave:5,morality:1,mystery:5,humor:1,sociable:1,classic:4},
  {id:"steve",name:"Steve Raglan",folder:F1,file:"Steve Raglan.png",brave:4,morality:1,mystery:4,humor:2,sociable:4,classic:3},
  {id:"vanessa",name:"Vanessa Shelly",folder:F1,file:"Vanessa Shelly.png",brave:4,morality:4,mystery:3,humor:3,sociable:4,classic:3},
  {id:"william",name:"William Afton",folder:F1,file:"William Afton.png",brave:4,morality:1,mystery:5,humor:1,sociable:3,classic:4},
  {id:"alex",name:"Alex",folder:F2,file:"Alex.png",brave:2,morality:4,mystery:2,humor:3,sociable:3,classic:3},
  {id:"elizabeth",name:"Elizabeth Afton",folder:F2,file:"Elizabeth Afton.png",brave:2,morality:3,mystery:4,humor:2,sociable:3,classic:3},
  {id:"henry",name:"Henry Emily",folder:F2,file:"Henry Emily.png",brave:4,morality:5,mystery:4,humor:2,sociable:2,classic:5},
  {id:"jeremiah",name:"Jeremiah",folder:F2,file:"Jeremiah.png",brave:2,morality:4,mystery:2,humor:3,sociable:3,classic:3},
  {id:"lisa",name:"Lisa",folder:F2,file:"Lisa.png",brave:2,morality:4,mystery:2,humor:3,sociable:4,classic:3},
  {id:"mangle",name:"Mangle",folder:F2,file:"Mangle.png",brave:3,morality:3,mystery:4,humor:2,sociable:1,classic:4},
  {id:"michael",name:"Michael Afton",folder:F2,file:"Michael Afton.png",brave:5,morality:4,mystery:4,humor:1,sociable:2,classic:3},
  {id:"puppet",name:"Puppet marionette",folder:F2,file:"Puppet marionette.png",brave:3,morality:5,mystery:5,humor:1,sociable:1,classic:4},
  {id:"rob",name:"Rob",folder:F2,file:"Rob.png",brave:3,morality:4,mystery:2,humor:4,sociable:4,classic:3},
  {id:"toybonnie",name:"Toy Bonnie",folder:F2,file:"Toy Bonnie.png",brave:4,morality:3,mystery:3,humor:4,sociable:4,classic:1},
  {id:"toychica",name:"Toy Chica",folder:F2,file:"Toy Chica.png",brave:3,morality:3,mystery:2,humor:4,sociable:5,classic:1},
  {id:"toyfreddy",name:"Toy Freddy",folder:F2,file:"Toy Freddy.png",brave:3,morality:4,mystery:1,humor:4,sociable:5,classic:1}
];

var QUOTES = [
  '"Let us learn about you..."','"Interesting choice..."','"Tell me more about yourself..."','"Hmm, very revealing..."',
  '"I see... go on..."','"Fascinating..."','"You are quite interesting..."','"Just a few more questions..."',
  '"I am getting a clearer picture..."','"Almost done..."','"One moment please..."','"Very good..."',
  '"Intriguing..."','"You remind me of someone..."','"Yes, yes, I am starting to see..."','"A pattern is emerging..."',
  '"Let us dig a little deeper..."','"Just a couple more..."','"Last one, I promise..."','"Let me think about this..."'
];

var QUESTIONS = [
  {text:"If you heard a strange noise in the middle of the night, you would...",
   opts:[{t:"Investigate it right away!",brave:5,mystery:4,humor:2},{t:"Hide under the covers",brave:1,humor:3,mystery:4},{t:"Call for help",brave:2,morality:5,sociable:5},{t:"Ignore it and go back to sleep",brave:2,humor:4,sociable:2}]},
  {text:"Where would you rather spend your time?",
   opts:[{t:"On stage, performing for a crowd",sociable:5,brave:4,humor:4},{t:"Backstage, fixing things",sociable:2,brave:3,classic:4},{t:"Exploring dark, hidden places",brave:5,mystery:5,sociable:1},{t:"With a few close friends",sociable:3,morality:5,humor:3}]},
  {text:"What role do you usually play in a group?",
   opts:[{t:"The leader",brave:5,sociable:5,morality:3},{t:"The funny one",humor:5,brave:3,sociable:4},{t:"The mysterious one",mystery:5,sociable:1,humor:1},{t:"The protector",morality:5,brave:4,sociable:3}]},
  {text:"How do you feel about rules?",
   opts:[{t:"I always follow them",morality:5,brave:2,humor:2},{t:"Rules are meant to be broken!",morality:1,brave:5,mystery:3},{t:"I follow some, ignore others",morality:3,brave:3,humor:3},{t:"I make my own rules",morality:1,brave:5,classic:4}]},
  {text:"Your favorite type of music is...",
   opts:[{t:"Loud rock or metal",brave:4,classic:4,humor:2},{t:"Pop or upbeat music",humor:4,sociable:4,classic:1},{t:"Creepy, atmospheric sounds",mystery:5,classic:4,brave:3},{t:"Classic oldies",classic:5,morality:4,sociable:3}]},
  {text:"When you meet someone new, you...",
   opts:[{t:"Smile and say hello!",sociable:5,humor:3,morality:5},{t:"Watch them from a distance first",mystery:4,sociable:1,brave:2},{t:"Try to prank them",humor:5,brave:3,morality:2},{t:"Just ignore them",sociable:1,mystery:3,brave:3}]},
  {text:"What's your favorite time of day?",
   opts:[{t:"Morning",morality:4,humor:4,brave:3},{t:"Afternoon",sociable:4,humor:3,classic:1},{t:"Evening",mystery:3,brave:3,classic:4},{t:"Midnight",mystery:5,brave:4,morality:2}]},
  {text:"If you had a special ability, it would be...",
   opts:[{t:"Invisibility",mystery:5,morality:2,sociable:1},{t:"Super strength",brave:5,morality:4,classic:4},{t:"Making people laugh",humor:5,sociable:5,morality:4},{t:"Reading minds",mystery:4,morality:3,brave:2}]},
  {text:"A friend is in trouble. You...",
   opts:[{t:"Rush in to help!",brave:5,morality:5,sociable:4},{t:"Make a clever plan first",brave:3,mystery:4,morality:4},{t:"Call for backup",sociable:4,morality:4,brave:2},{t:"Watch from a distance",brave:1,morality:2,mystery:3}]},
  {text:"What do you think about haunted places?",
   opts:[{t:"They are terrifying!",brave:1,mystery:5,humor:2},{t:"I would love to explore one!",brave:5,mystery:5,humor:2},{t:"They do not exist, silly",brave:3,mystery:1,humor:4},{t:"I feel at home there",mystery:5,brave:4,morality:2}]},
  {text:"Which animal do you relate to most?",
   opts:[{t:"A bear",brave:4,morality:3,classic:5},{t:"A rabbit",humor:3,classic:3,morality:3},{t:"A fox",brave:5,mystery:4,humor:3},{t:"A chicken",humor:4,sociable:3,brave:2}]},
  {text:"How do you deal with bullies?",
   opts:[{t:"Stand up to them",brave:5,morality:5,classic:3},{t:"Outsmart them with tricks",humor:4,mystery:3,brave:3},{t:"Avoid them",brave:1,sociable:1,mystery:2},{t:"Scare them away",brave:4,morality:1,mystery:5}]},
  {text:"What's most important to you?",
   opts:[{t:"Family",morality:5,sociable:4,brave:4},{t:"Fame",sociable:5,brave:4,humor:3},{t:"Getting even",morality:1,brave:4,mystery:5},{t:"Having fun",humor:5,sociable:4,morality:2}]},
  {text:"If you found a mysterious box, you would...",
   opts:[{t:"Open it immediately!",brave:5,mystery:5,humor:3},{t:"Study it carefully first",mystery:4,brave:2,morality:4},{t:"Leave it alone",brave:1,morality:4,mystery:1},{t:"Shake it and listen",humor:4,mystery:3,brave:3}]},
  {text:"Choose a costume for Halloween:",
   opts:[{t:"A classic monster",classic:5,mystery:5,brave:4},{t:"A superhero",brave:4,morality:5,classic:1},{t:"Something funny",humor:5,sociable:4,brave:2},{t:"A creepy vintage doll",mystery:4,classic:4,humor:1}]},
  {text:"How old do you act compared to your real age?",
   opts:[{t:"Older and more mature",classic:5,morality:4,humor:1},{t:"Younger and more playful",humor:5,classic:1,sociable:4},{t:"About my age",morality:3,sociable:3,brave:3},{t:"It depends on the situation",mystery:4,humor:3,brave:3}]},
  {text:"What's your biggest fear?",
   opts:[{t:"Being alone forever",sociable:5,morality:4,mystery:2},{t:"Losing control",brave:2,morality:3,mystery:4},{t:"Nothing scares me!",brave:5,humor:4,mystery:1},{t:"The dark",brave:1,mystery:5,classic:3}]},
  {text:"At a sleepover, you're most likely to...",
   opts:[{t:"Tell ghost stories",mystery:4,brave:3,humor:3},{t:"Start a pillow fight",humor:5,sociable:4,brave:3},{t:"Fall asleep first",classic:3,humor:3,sociable:2},{t:"Sneak around and prank others",mystery:4,humor:5,morality:2}]},
  {text:"What kind of movie do you prefer?",
   opts:[{t:"Horror",brave:4,mystery:5,classic:4},{t:"Comedy",humor:5,sociable:4,classic:1},{t:"Action",brave:5,classic:3,morality:3},{t:"Mystery",mystery:4,brave:2,classic:3}]},
  {text:"Deep down, you believe you are...",
   opts:[{t:"A hero",brave:5,morality:5,sociable:4},{t:"A mystery",mystery:5,sociable:1,humor:1},{t:"A prankster",humor:5,morality:2,brave:3},{t:"Still figuring it out",mystery:3,morality:3,brave:2}]}
];

// ===== AUDIO SYSTEM =====
var actx = null, bgmGain = null, musicOn = true, bgmPlaying = false, bgmTimer = null;
var TRAITS = ["brave","morality","mystery","humor","sociable","classic"];

function initAudio() {
  if (actx) return;
  actx = new AudioContext();
  bgmGain = actx.createGain();
  bgmGain.gain.value = 0.25;
  bgmGain.connect(actx.destination);
  if (musicOn) startBGM();
}

function noteOn(freq, start, dur) {
  if (!actx || !musicOn) return;
  var o = actx.createOscillator(), g = actx.createGain();
  o.type = "triangle"; o.frequency.value = freq;
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(0.12, start + 0.05);
  g.gain.linearRampToValueAtTime(0, start + dur);
  o.connect(g); g.connect(bgmGain);
  o.start(start); o.stop(start + dur + 0.05);
}

function noise(start, dur, vol, dest, ignoreMute) {
  if (!actx) return;
  if (!ignoreMute && !musicOn) return;
  var len = Math.floor(actx.sampleRate * dur);
  var buf = actx.createBuffer(1, len, actx.sampleRate);
  var d = buf.getChannelData(0);
  for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  var src = actx.createBufferSource(), g = actx.createGain();
  src.buffer = buf;
  g.gain.setValueAtTime(vol, start);
  g.gain.linearRampToValueAtTime(0, start + dur);
  src.connect(g); g.connect(dest || bgmGain);
  src.start(start); src.stop(start + dur);
}

function startBGM() {
  if (!actx || bgmPlaying) return;
  bgmPlaying = true;
  playLoop();
}

function stopBGM() {
  bgmPlaying = false;
  if (bgmTimer) { clearTimeout(bgmTimer); bgmTimer = null; }
}

function playLoop() {
  if (!bgmPlaying || !actx) return;
  var beat = 0.3;
  var notes = [
    {f:329.63,d:2},{f:349.23,d:1},{f:329.63,d:1},{f:261.63,d:2},{f:293.66,d:1},{f:329.63,d:1},{f:349.23,d:1},{f:329.63,d:2},
    {f:440.00,d:2},{f:329.63,d:2},{f:349.23,d:1},{f:392.00,d:1},{f:329.63,d:2},{f:293.66,d:1},{f:261.63,d:2},{f:220.00,d:2},
    {f:261.63,d:2},{f:293.66,d:1},{f:329.63,d:1},{f:349.23,d:1},{f:329.63,d:1},{f:293.66,d:1},{f:261.63,d:2},{f:220.00,d:2},
    {f:329.63,d:2},{f:349.23,d:1},{f:329.63,d:2},{f:261.63,d:2},{f:220.00,d:3}
  ];
  var totalDur = 0.1;
  notes.forEach(function(n) { totalDur += n.d * beat; });
  var now = actx.currentTime + 0.05;
  noise(now, totalDur, 0.03, bgmGain);
  var t = now;
  notes.forEach(function(n) { noteOn(n.f, t, n.d * beat * 0.85); t += n.d * beat; });
  bgmTimer = setTimeout(playLoop, totalDur * 1000);
}

function clickSound() {
  if (!actx || !musicOn) return;
  var o = actx.createOscillator(), g = actx.createGain();
  o.type = "square"; o.frequency.value = 800;
  g.gain.setValueAtTime(0.06, actx.currentTime);
  g.gain.linearRampToValueAtTime(0, actx.currentTime + 0.06);
  o.connect(g); g.connect(actx.destination);
  o.start(); o.stop(actx.currentTime + 0.06);
}

function jumpscareSound() {
  if (!actx) { initAudio(); if (!actx) return; }
  var now = actx.currentTime;
  var o1 = actx.createOscillator(), g1 = actx.createGain();
  o1.type = "sawtooth";
  o1.frequency.setValueAtTime(80, now);
  o1.frequency.linearRampToValueAtTime(35, now + 1.5);
  g1.gain.setValueAtTime(0, now);
  g1.gain.linearRampToValueAtTime(0.3, now + 0.08);
  g1.gain.linearRampToValueAtTime(0.1, now + 1.5);
  g1.gain.linearRampToValueAtTime(0, now + 2);
  o1.connect(g1); g1.connect(actx.destination);
  o1.start(now); o1.stop(now + 2);
  var o2 = actx.createOscillator(), g2 = actx.createGain();
  o2.type = "square";
  o2.frequency.setValueAtTime(1200, now + 0.08);
  o2.frequency.linearRampToValueAtTime(3500, now + 0.25);
  o2.frequency.linearRampToValueAtTime(600, now + 0.8);
  g2.gain.setValueAtTime(0, now);
  g2.gain.linearRampToValueAtTime(0.1, now + 0.12);
  g2.gain.linearRampToValueAtTime(0.03, now + 0.8);
  g2.gain.linearRampToValueAtTime(0, now + 1.2);
  o2.connect(g2); g2.connect(actx.destination);
  o2.start(now + 0.08); o2.stop(now + 1.2);
  noise(now + 0.05, 0.35, 0.25, actx.destination, true);
}

function speakAha() {
  if (typeof speechSynthesis === "undefined") return;
  var u = new SpeechSynthesisUtterance("Aha! I got you.");
  u.lang = "en-US"; u.pitch = 0.25; u.rate = 0.55; u.volume = 1;
  var voices = speechSynthesis.getVoices();
  var v = null;
  for (var i = 0; i < voices.length; i++) {
    if (voices[i].lang.startsWith("en") && voices[i].name.indexOf("Male") >= 0) { v = voices[i]; break; }
  }
  if (!v) {
    for (var i = 0; i < voices.length; i++) {
      if (voices[i].lang.startsWith("en")) { v = voices[i]; break; }
    }
  }
  if (v) u.voice = v;
  setTimeout(function() { speechSynthesis.speak(u); }, 800);
}

// ===== GAME STATE =====
var scores = {};
var currentQ = 0;
var els = {};
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function init() {
  els.sIntro = document.getElementById("scene-intro");
  els.sQuiz = document.getElementById("scene-quiz");
  els.sResult = document.getElementById("scene-result");
  els.sJumpscare = document.getElementById("scene-jumpscare");
  els.btnStart = document.getElementById("btn-start");
  els.btnYes = document.getElementById("btn-yes");
  els.btnNo = document.getElementById("btn-no");
  els.btnMusic = document.getElementById("btn-music");
  els.progFill = document.getElementById("progress-fill");
  els.progress = document.querySelector("[role='progressbar']");
  els.qNum = document.getElementById("question-num");
  els.qText = document.getElementById("question-text");
  els.opts = document.getElementById("options-container");
  els.quotes = document.getElementById("quotes");
  els.resName = document.getElementById("result-name");
  els.imgIntro = document.getElementById("img-intro");
  els.imgResult = document.getElementById("img-result");
  els.imgJump = document.getElementById("img-jumpscare");
  els.jOverlay = document.getElementById("jumpscare-overlay");
  els.jImg = document.getElementById("jumpscare-img-container");

  els.imgIntro.src = BASE + "Start of the Game - Counselor Steve Raglan.png";
  els.imgJump.src = BASE + "Ending - Jump Scare.png";

  els.btnStart.addEventListener("click", startQuiz);
  els.btnYes.addEventListener("click", triggerJumpscare);
  els.btnNo.addEventListener("click", triggerJumpscare);
  els.btnMusic.addEventListener("click", toggleMusic);

  document.addEventListener("click", function firstClick() { initAudio(); }, { once: true });

  if (typeof speechSynthesis !== "undefined") {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = function() { speechSynthesis.getVoices(); };
  }

  showScene("intro");
}

function showScene(name) {
  var scenes = {intro: els.sIntro, quiz: els.sQuiz, result: els.sResult, jumpscare: els.sJumpscare};
  Object.keys(scenes).forEach(function(sceneName) {
    var isActive = sceneName === name;
    scenes[sceneName].classList.toggle("active", isActive);
    scenes[sceneName].setAttribute("aria-hidden", String(!isActive));
  });
}

function startQuiz() {
  clickSound();
  scores = {};
  CHARS.forEach(function(c) { scores[c.id] = 0; });
  currentQ = 0;
  showScene("quiz");
  renderQuestion();
}

function renderQuestion() {
  var q = QUESTIONS[currentQ];
  els.qNum.textContent = "Question " + (currentQ + 1) + " of " + QUESTIONS.length;
  els.qText.textContent = q.text;
  els.progFill.style.width = ((currentQ + 1) / QUESTIONS.length * 100) + "%";
  els.progress.setAttribute("aria-valuenow", String(currentQ + 1));
  els.opts.innerHTML = "";
  q.opts.forEach(function(opt, idx) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt.t;
    btn.addEventListener("click", function() { selectOption(idx); });
    btn.style.opacity = "0";
    btn.style.transform = "translateX(-20px)";
    setTimeout(function() {
      btn.style.transition = "all 0.3s ease";
      btn.style.opacity = "1";
      btn.style.transform = "translateX(0)";
    }, 100 + idx * 80);
    els.opts.appendChild(btn);
  });
  var qi = Math.min(currentQ, QUOTES.length - 1);
  els.quotes.textContent = QUOTES[qi];
  els.qText.focus();
}

function selectOption(idx) {
  clickSound();
  var q = QUESTIONS[currentQ];
  var sel = q.opts[idx];
  CHARS.forEach(function(c) {
    var match = 0;
    TRAITS.forEach(function(t) {
      if (sel[t] !== undefined) match += (5 - Math.abs(c[t] - sel[t]));
    });
    scores[c.id] += match;
  });
  currentQ++;
  if (currentQ >= QUESTIONS.length) { showResult(); return; }
  els.opts.innerHTML = "";
  setTimeout(renderQuestion, 350);
}

function showResult() {
  var best = null, bestScore = -1;
  CHARS.forEach(function(c) {
    if (scores[c.id] > bestScore) { bestScore = scores[c.id]; best = c; }
  });
  var tied = CHARS.filter(function(c) { return scores[c.id] === bestScore; });
  if (tied.length > 1) best = tied[Math.floor(Math.random() * tied.length)];
  els.resName.textContent = "You are " + best.name + "!";
  els.imgResult.src = BASE + best.folder + best.file;
  els.imgResult.alt = best.name + " character result";
  showScene("result");
  els.resName.focus();
}

function triggerJumpscare() {
  jumpscareSound();
  showScene("jumpscare");
  if (!reduceMotion) {
    els.jOverlay.style.animation = "flashRed 2s ease-out";
    els.jImg.style.animation = "zoomIn 2s ease-out forwards";
    document.body.style.animation = "shake 0.5s ease-in-out";
  }
  speakAha();
  setTimeout(function() {
    els.jOverlay.style.animation = "";
    els.jImg.style.animation = "";
    document.body.style.animation = "";
  }, 3000);
}

function toggleMusic() {
  musicOn = !musicOn;
  if (musicOn) { startBGM(); } else { stopBGM(); }
  els.btnMusic.textContent = "Music: " + (musicOn ? "ON" : "OFF");
  els.btnMusic.setAttribute("aria-pressed", String(musicOn));
  els.btnMusic.setAttribute("aria-label", musicOn ? "Turn music off" : "Turn music on");
  els.btnMusic.style.borderColor = musicOn ? "#4a2080" : "#ff3030";
  els.btnMusic.style.color = musicOn ? "#b090e0" : "#ff4444";
}

window.addEventListener("DOMContentLoaded", init);
