const $ = (s) => document.querySelector(s),
  yes = $("#yes"),
  no = $("#no"),
  letter = $("#letter"),
  again = $("#again"),
  music = $("#music");
const song = $("#song"),
  musicLabel = music.querySelector("span");
function updateMusic() {
  musicLabel.textContent = song.error
    ? "Music unavailable"
    : song.paused
      ? "Play music"
      : "Pause music";
}
song.addEventListener("playing", updateMusic);
song.addEventListener("play", updateMusic);
song.addEventListener("pause", updateMusic);
song.addEventListener("error", updateMusic);
async function startMusic() {
  try {
    await song.play();
  } catch (error) {
    if (error.name === "NotAllowedError" || error.name === "AbortError") {
      updateMusic();
      return;
    }
    musicLabel.textContent = "Music unavailable";
    console.error("Unable to play the bundled music file.", error);
  }
}
music.onclick = () => {
  if (song.paused) startMusic();
  else song.pause();
};
updateMusic();
startMusic();
const questions = [
  [
    "Will you go on a <em>date with me?</em>",
    "Just us, a video call, and a little surprise.",
  ],
  [
    "Will you spend the next <em>two hours</em> with me?",
    "I have a feeling they’ll fly by.",
  ],
  [
    "Would you like to <em>listen to songs</em> with me?",
    "I’ll play one for you, then you pick one for me.",
  ],
  [
    "Will you give me a <em>hot, sexy kiss</em> that takes my breath away?",
    "I’m blushing a little just asking.",
  ],
  [
    "Are you ready to <em>make love</em> today?",
    "Only if you want to. I’m happy just being with you.",
  ],
];
for (let i = 0; i < 62; i++) {
  const h = document.createElement("i"),
    big = i < 8;
  const left = big ? [6, 83, 13, 91, 3, 78, 6, 89][i] : ((i * 37.67) % 102) - 2;
  const top = big
    ? [34, 19, 56, 48, 71, 80, 94, 96][i]
    : ((i * 21.27) % 106) - 3;
  h.style.cssText =
    "left:" +
    left +
    "%;top:" +
    top +
    "%;--w:" +
    (big ? "clamp(44px,7vw,115px)" : 12 + (i % 28) + "px") +
    ";--r:" +
    (((i * 53) % 69) - 34) +
    "deg;--period:" +
    (8 + (i % 9)) +
    "s;animation-delay:-" +
    (i % 13) +
    "s";
  $("#sky").append(h);
}

for (let n = 1; n <= 96; n++) {
  const star = document.createElement("b");
  star.style.cssText =
    "left:" +
    ((n * 61.803) % 100) +
    "%;top:" +
    ((n * n * 1.721) % 100) +
    "%;width:" +
    (n % 4 === 0 ? 22 : 7 + (n % 8)) +
    "px;--period:" +
    (2 + (n % 5) * 0.63) +
    "s;animation-delay:-" +
    (n % 9) * 0.73 +
    "s";
  $("#sky").append(star);
}
$("#sky").insertAdjacentHTML(
  "beforeend",
  `<span></span><span></span>
<svg id="moon" viewBox="0 0 112 110"><defs><linearGradient id="gold" x2="0" y2="1"><stop stop-color="#fffef1"/><stop offset="1" stop-color="#ffe294"/></linearGradient></defs>
<path fill="url(#gold)" d="M65 6A49 49 0 1 0 104 70A43 43 0 0 1 65 6Z"/>
<path fill="#fffbe0" d="M78 15Q79 32 91 33Q79 34 78 51Q76 34 64 33Q76 32 78 15M99 4L101 11L108 13L101 15L99 22L97 15L90 13L97 11Z"/></svg>`,
);
const cats = [
  "assets/shocked.png",
  "assets/sad.png",
  "assets/angry.png",
  "assets/crying.png",
  "assets/confused.png",
  "assets/sulking.png",
  "assets/pleading.png",
  "assets/frustrated.png",
  "assets/shy.png",
  "assets/heart-eyed.png",
];
const moods = [
  "Shocked",
  "Sad",
  "Angry",
  "Crying",
  "Confused",
  "Sulking",
  "Pleading",
  "Frustrated",
  "Shy",
  "Heart-eyed",
];
let count = 0;
function react() {
  let n = count++,
    img = $("#reaction");
  img.src = cats[n];
  img.alt = moods[n] + " kitten";
  img.hidden = false;
  $("#art").toggleAttribute("hidden", true);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    img.animate(
      [
        { scale: 0.85, rotate: "-5deg" },
        { scale: 1, rotate: "0deg" },
      ],
      { duration: 240 },
    );
}
let index = 0,
  flight = null;
const slot = document.createElement("span");
slot.id = "slot";
function resetNo() {
  flight?.cancel();
  flight = null;
  if (slot.isConnected) slot.replaceWith(no);
  no.classList.remove("roaming");
  no.removeAttribute("style");
}
let declined = false;
function render() {
  declined = false;
  yes.textContent = "Yes!  ♥";
  resetNo();
  count = 0;
  no.hidden = false;
  $("#reaction").hidden = true;
  let end = index === 5;
  $("#progress").innerHTML = questions
    .map(
      (_, i) =>
        '<svg viewBox="0 0 22 20" aria-hidden="true"><path d="M11 18C-10 5 5-4 11 4C17-4 32 5 11 18Z" stroke="currentColor" stroke-width="1.5" fill="' +
        (i <= index ? "currentColor" : "none") +
        '"/></svg>',
    )
    .join("");
  $("#progress").hidden = end;
  $("#progress").setAttribute(
    "aria-label",
    end ? "Complete" : "Question " + (index + 1) + " of 5",
  );
  $("#question").hidden = $("#actions").hidden = end;
  $("#art").toggleAttribute("hidden", end);
  letter.hidden = again.hidden = !end;
  if (!end) {
    $("h1").innerHTML = questions[index][0];
    $("#sub").textContent = questions[index][1];
    return;
  }
  letter.innerHTML = `<svg id="seal" aria-hidden="true" viewBox="0 0 320 82">
<defs><g id="sprig"><path d="M4 49Q68 26 111 49M52 39Q78 31 89 19M70 41Q85 51 96 56" stroke="#b57a43" stroke-width="1.5" fill="none"/>
<path fill="#d6a05e" d="M45 40Q24 43 22 30Q39 29 45 40M74 32Q59 27 65 16Q76 20 74 32M76 44Q65 60 52 54Q58 43 76 44M94 55Q115 53 114 66Q101 69 94 55"/>
<path fill="#e25268" d="M86 23C68 7 86 4 89 14C103 4 103 20 86 23Z"/><circle cx="38" cy="52" r="3" fill="#ea8790"/></g></defs>
<use href="#sprig"/><use href="#sprig" transform="translate(320 0) scale(-1 1)"/>
<g transform="rotate(-6 160 40)" stroke="#b04458" stroke-width="1.6" stroke-linejoin="round">
<rect x="121" y="18" width="78" height="51" rx="5" fill="#ffc8c4"/>
<path d="M123 67L160 37L197 67Z" fill="#ffe4d6"/><path d="M122 20L160 49L198 20Z" fill="#fff1dd"/>
<path d="M160 55C135 39 155 30 160 41C166 30 185 39 160 55Z" fill="#d7254d"/></g></svg>
<h1>My dear love,</h1>
<div class="letter-page"><p>I have a little confession. Sometimes I look at your pictures and just smile. I feel something so deep in my heart, and I think this is what people call LOVE. Whenever you message me, I see your name light up my phone, and I’m smiling before I’ve even read a word.</p>
<p>There’s so much I want to do with you. I want to spend my life with you and share every little moment, from our highest highs to our lowest lows. I want to show you how much joy we can find together, even on the hard days.</p>
</div><div class="letter-page"><p>I want to make you coffee every morning so it’s ready when you wake up. I want to travel the whole world with you. There’s so much more, but I’ll leave the rest a mystery for now.</p>
<p>Tonight, I just want a little time with you, with nothing else on our minds. We’ll listen to songs together, play a few games, and I’ll try out some of my best pick-up lines on you. And if you’re ready and you want to, we can make love tonight, too.</p>
</div><p class="closing">Text me when you’re free. I’d love to spend an evening with you.</p>
<footer>With love,<strong>Suraj <span>♥</span></strong></footer>`;
  letter.className = "enter";
  window.scrollTo(0, 0);
}
yes.onclick = () => {
  if (declined) {
    index = questions.length;
    render();
    return;
  }
  if (index < questions.length) {
    index++;
    render();
  }
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function distance(x, y, b) {
  return Math.hypot(
    Math.max(b.left - x, 0, x - b.right),
    Math.max(b.top - y, 0, y - b.bottom),
  );
}
function dodge() {
  if (no.hidden || index >= 3 || flight?.playState === "running") return;
  const b = no.getBoundingClientRect();
  react();
  if (count === cats.length) {
    no.hidden = true;
    slot.remove();
    $("#actions").append(no);
    return;
  }
  if (reduced.matches) return;
  const w = b.width,
    h = b.height;
  const dx = Math.max(0, document.documentElement.clientWidth - w - 28);
  const dy = Math.max(0, window.innerHeight - h - 28);
  const avoid = [yes, music, $("#question"), $("#reaction")].map((el) =>
    el.getBoundingClientRect(),
  );
  let best = -Infinity,
    x,
    y;
  for (let i = 0; i < 100; i++) {
    const u = 14 + Math.random() * dx,
      v = 14 + Math.random() * dy;
    const ax = Math.abs(u - b.left),
      ay = Math.abs(v - b.top);
    const blocked = avoid.map(
      (r) =>
        u < r.right + 10 &&
        u + w > r.left - 10 &&
        v < r.bottom + 10 &&
        v + h > r.top - 10,
    );
    const score =
      Math.random() +
      Math.min(1, Math.hypot(ax, ay) / Math.max(1, Math.hypot(dx, dy) * 0.48)) -
      (ax < dx * 0.18 ? 3 : 0) -
      (ay < dy * 0.18 ? 3 : 0) -
      (blocked[0] || blocked[1] ? 50 : 0) -
      (blocked[2] ? 10 : 0) -
      (blocked[3] ? 2 : 0);
    if (score > best) {
      best = score;
      x = u;
      y = v;
    }
  }
  if (!slot.isConnected) {
    slot.style.width = w + "px";
    slot.style.height = h + "px";
    no.replaceWith(slot);
    document.body.append(no);
    no.classList.add("roaming");
    no.style.width = w + "px";
  }
  const at = (a, b) => "translate3d(" + a + "px," + b + "px,0)";
  no.style.transform = at(x, y);
  flight = no.animate(
    [{ transform: at(b.left, b.top) }, { transform: at(x, y) }],
    { duration: 550, easing: "cubic-bezier(.22,.65,.32,1)" },
  );
}
document.addEventListener("pointermove", (e) => {
  if (
    e.pointerType !== "mouse" ||
    e.buttons ||
    reduced.matches ||
    no.hidden ||
    index >= questions.length
  )
    return;
  if (distance(e.clientX, e.clientY, yes.getBoundingClientRect()) < 6) return;
  if (distance(e.clientX, e.clientY, no.getBoundingClientRect()) <= 38) dodge();
});
no.onclick = (e) => {
  e.preventDefault();
  if (index < 3) {
    dodge();
    return;
  }
  declined = true;
  no.hidden = true;
  $("#progress").hidden = true;
  $("#question h1").innerHTML = "Of course, <em>no pressure.</em>";
  $("#sub").textContent =
    "Let’s just enjoy the music and each other’s company.";
  yes.textContent = "Read my letter";
};
window.addEventListener("resize", () => {
  if (slot.isConnected) resetNo();
});
again.onclick = () => {
  index = 0;
  render();
  yes.focus();
};
render();
