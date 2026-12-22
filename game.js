const $ = s => document.querySelector(s);
const screen = $("#screen"), lever = $("#lever"), reels = $(".reels");
const KEY = "idiomatic-" + PUZZLE.number;
let state = { i: 0, scores: [], star: false };
let sound = true, audio;

try { state = JSON.parse(localStorage.getItem(KEY)) || state; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const clean = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function beep(freq, len = 0.12) {
  if (!sound) return;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = "square"; o.frequency.value = freq; g.gain.value = 0.04;
  o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + len);
}
function el(tag, text, cls) {
  const e = document.createElement(tag);
  e.textContent = text; if (cls) e.className = cls;
  screen.append(e); return e;
}
function setReels(icon) { [...reels.children].forEach(r => r.textContent = icon); }

function intro() {
  screen.innerHTML = "";
  el("p", "The Idiom-atic was built to make sense of the world’s language. Then someone spilled fizzy pop into it.");
  el("p", "Now films come out in Latin, slogans talk posh and names are scrambled. Can you work out what it means?");
  el("p", "5 questions. 3 coins for first try, 2 with a hint, 1 on a second try. Pull the lever to start.");
}

function ask() {
  const r = PUZZLE.rounds[state.i];
  let tries = 0, hinted = false;
  screen.innerHTML = ""; setReels(r.icon);
  el("strong", `${state.i + 1} of 5: ${r.name}`);
  el("p", r.q); el("div", r.big, "big");
  const msg = document.createElement("p");

  const finish = won => {
    const pts = won ? Math.max(1, 3 - (hinted ? 1 : 0) - (tries ? 2 : 0)) : 0;
    state.scores.push(pts); state.i++; save();
    screen.querySelectorAll("button,input").forEach(x => x.disabled = true);
    const right = r.options ? r.options[r.correct] : r.answers[0];
    msg.textContent = `${won ? `+${pts} coins!` : `It was “${right}”.`} ${r.story}`;
    beep(won ? 880 : 160, 0.3);
    if (r.bonus) bonus(r.bonus); else lever.disabled = false;
  };
  const guess = (ok, button) => {
    if (ok) return finish(true);
    if (tries++) return finish(false);
    if (button) button.disabled = true;
    msg.textContent = "Clunk. One more try."; beep(200);
  };

  if (r.options) {
    r.options.forEach((o, n) => { const b = el("button", o, "option"); b.onclick = () => guess(n === r.correct, b); });
  } else {
    const input = el("input", "");
    input.setAttribute("aria-label", "Your answer"); input.placeholder = "Type your answer";
    const go = () => { if (clean(input.value)) guess(r.answers.some(a => clean(a) === clean(input.value))); };
    input.onkeydown = e => { if (e.key === "Enter") go(); };
    el("button", "Check answer").onclick = go;
  }
  const h = el("button", "Show hint");
  h.onclick = () => { hinted = true; h.disabled = true; msg.textContent = r.hint; };
  screen.append(msg);
}

function bonus(b) {
  el("p", b.q);
  const buttons = b.options.map((o, n) => {
    const btn = el("button", o, "option");
    btn.onclick = () => {
      state.star = n === b.correct; save();
      buttons.forEach(x => x.disabled = true);
      el("p", state.star ? "⭐ Golden coin!" : `It was ${b.options[b.correct]}.`);
      lever.disabled = false;
    };
    return btn;
  });
}

function results() {
  screen.innerHTML = ""; setReels("🪙"); lever.disabled = true;
  const total = state.scores.reduce((a, b) => a + b, 0);
  const rank = total === 15 ? "JACKPOT" : total >= 10 ? "Silver Tongue" : total >= 5 ? "Smooth Talker" : "Tongue-Tied";
  const squares = state.scores.map(s => s === 3 ? "🟨" : s ? "🟧" : "⬛").join("");
  const text = `🎰 The Idiom-atic #${PUZZLE.number}\n${squares}${state.star ? " ⭐" : ""}\n${total}/15 · ${rank}`;
  el("div", rank, "big");
  el("pre", text);
  const share = el("button", "Share result");
  share.onclick = async () => {
    const full = text + "\n" + location.href;
    try {
      if (navigator.share) await navigator.share({ text: full });
      else { await navigator.clipboard.writeText(full); share.textContent = "Copied"; }
    } catch (e) { if (e.name !== "AbortError") share.textContent = "Select the text above to copy"; }
  };
  el("p", "Come back for the next puzzle.");
}

lever.onclick = () => {
  lever.disabled = true; lever.classList.add("pulled"); reels.classList.add("spin"); beep(330);
  setTimeout(() => {
    lever.classList.remove("pulled"); reels.classList.remove("spin"); beep(660);
    if (state.i < PUZZLE.rounds.length) ask(); else results();
  }, 900);
};
$("#mute").onclick = e => { sound = !sound; e.target.textContent = sound ? "Sound on" : "Sound off"; };

if (state.i >= PUZZLE.rounds.length) results(); else intro();
