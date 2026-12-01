/* =====================================================
   VARSHI BIRTHDAY WEBSITE CONFIGURATION
   EDIT ONLY THIS SECTION
===================================================== */
const CONFIG = {
    name: "Varshi",
    date: "DECEMBER • 07 • 2026",
    endDate: "07 • 12 • 2026",
    tagline: "A little piece of our memories, made just for you.",
    song: "public/music/perfect.mp3",
    bestPhoto: "1.jpeg",
    bestPhotoPosition: "center 30%",   // keeps faces in frame; tweak e.g. "center 20%"
    bestPhotoQuote: "Some pictures capture a moment. Some pictures bring the whole moment back.",
    memories: [
        {image: "9.jpeg", caption: "The beginning of another story."},
        {image: "2.jpeg", caption: "We definitely thought this was a good idea."},
        {image: "3.jpeg", caption: "One of those days that went completely off-script."},
        {image: "4.jpeg", caption: "Proof that we can turn absolutely nothing into a memory."},
        {image: "5.jpeg", caption: "Still one of my favorite moments."},
        {image: "6.jpeg", caption: "The kind of moment you wish you could replay."},
        {image: "7.jpeg", caption: "A little chaos. A lot of laughter."},
        {image: "8.jpeg", caption: "And somehow, here we are."}
    ],
    reasons: [
        {emoji: "😂", title: "Professional Troublemaker",
         text: "Somehow, you can turn the most normal situation into complete chaos — and somehow, those are usually the moments we end up laughing about the most.",
         quote: "Life is a little more fun when there's someone willing to make it unnecessarily chaotic."},
        {emoji: "🫶", title: "Always There",
         text: "You don't always need the right words. Sometimes just knowing you're there is enough. Through good days, bad days, and completely random ones, you've always been someone I could count on.",
         quote: "Some people show up. You stayed."},
        {emoji: "🤝", title: "Partner in Crime",
         text: "Bad ideas somehow become better when we're doing them together. Somehow every random plan turns into a story worth remembering.",
         quote: "The best memories usually start with, 'This probably isn't a good idea.'"},
        {emoji: "💀", title: "Understands My Nonsense",
         text: "I can say something completely ridiculous and somehow you already know exactly what I mean. You understand the jokes, random thoughts and nonsense that nobody else would even try to understand.",
         quote: "You don't just understand my words. You understand the nonsense behind them."},
        {emoji: "❤️", title: "Someone I Genuinely Value",
         text: "Behind all the jokes, random conversations and chaos, you're someone I genuinely value. I'm grateful for the memories we've made and for the person you've become in my life.",
         quote: "Some people become part of your life quietly, and then you realize you wouldn't want the story without them."}
    ],
    secretMessage: `
I don't think I say it enough, but I'm genuinely grateful that you're part of my life.

We've had random conversations, stupid jokes, unexpected chaos, and moments that probably wouldn't mean much to anyone else.

But somehow, those are the moments I remember the most.

I hope you know that you're someone I genuinely value, and I hope life gives us many more memories that we'll look back on and laugh about.

Stay exactly the person you are.

Happy Birthday, Varshi.
`,
    secretFooter: "Some people become memories. Some become part of your story. You became part of mine.",
    finalMessage: "I hope this year brings you more reasons to laugh, more places to go, more memories to make, and more moments where you realize just how much you've grown.",
    signature: "— Your Bestie"
};
/* ================= END OF CONFIGURATION ================= */

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = i => String(i + 1).padStart(2, '0');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));

// image with a premium placeholder if the file is missing
function safeImg(src, num, alt = '', pos) {
  const img = new Image(); img.src = src; img.alt = alt; img.loading = 'lazy';
  if (pos) img.style.objectPosition = pos;
  img.onerror = () => { const d = document.createElement('div'); d.className = 'ph'; d.setAttribute('role', 'img'); d.setAttribute('aria-label', alt || 'Photo placeholder');
    d.innerHTML = `<em>${num}</em><span>MEMORY WAITING TO BE ADDED</span>`; img.replaceWith(d); };
  return img;
}

/* ---------- fill content ---------- */
const name = CONFIG.name;
document.title = `For ${name}`;
$('#heroName').textContent = name.toUpperCase(); $('#endName').textContent = name.toUpperCase();
$('#tagline').textContent = CONFIG.tagline; $('#heroDate').textContent = CONFIG.date; $('#endDate').textContent = CONFIG.endDate;
$('#forName').textContent = `For ${name}...`; $('#sfoot').textContent = CONFIG.secretFooter;
$('#fMsg').textContent = CONFIG.finalMessage; $('#fSign').textContent = CONFIG.signature;
$('#bpq').textContent = `"${CONFIG.bestPhotoQuote}"`;
$('#zoom').appendChild(safeImg(CONFIG.bestPhoto, '01', 'Us', CONFIG.bestPhotoPosition));
$('#drawer').innerHTML = $('.links').innerHTML;

CONFIG.memories.forEach((m, i) => {
  const d = document.createElement('div'); d.className = `mem r${i % 4} reveal`; d.style.setProperty('--d', (i % 3) * .12 + 's');
  const b = document.createElement('button'); b.setAttribute('aria-label', `Open memory ${pad(i)}: ${m.caption}`);
  b.append(safeImg(m.image, pad(i), m.caption));
  b.insertAdjacentHTML('beforeend', `<span class="num">${pad(i)}</span><span class="cap">${m.caption}</span>`);
  b.onclick = () => openLightbox(i, b); d.append(b); $(i < 4 ? '#grid1' : '#grid2').append(d);
});
CONFIG.reasons.forEach((r, i) => {
  const d = document.createElement('article'); d.className = 'card reveal' + (i === 4 ? ' wide' : ''); d.style.setProperty('--d', (i % 3) * .12 + 's');
  d.innerHTML = `<span class="cnum">${pad(i)}</span><span class="ico" aria-hidden="true">${r.emoji}</span><h3>${r.title}</h3><p>${r.text}</p><blockquote class="cq">"${r.quote}"</blockquote>`;
  $('#cards').append(d);
});

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); io.unobserve(t);
  later(() => t.classList.remove('reveal', 'in'), 2800);   // frees hover transitions afterwards
}), {rootMargin: '0px 0px -10% 0px'});
$$('.reveal').forEach(el => { el.dataset.r = 1; io.observe(el); });

/* ---------- navigation ---------- */
const drawer = $('#drawer'), burger = $('#burger');
const closeMenu = () => { drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]'); if (!b) return;
  closeMenu(); document.getElementById(b.dataset.go)?.scrollIntoView({behavior: 'smooth'});
});
burger.onclick = () => burger.setAttribute('aria-expanded', drawer.classList.toggle('open'));

/* ---------- music: starts ONLY from the Enter click ---------- */
let audio = null;
const updateMusicUI = p => { $('#musicTxt').textContent = p ? 'PLAYING' : 'PAUSED'; $('#musicBtn').classList.toggle('on', p); };
async function startMusic() {
  if (!audio) {
    audio = new Audio(); audio.loop = true; audio.volume = +$('#vol').value;
    audio.addEventListener('error', () => { $('#music').hidden = true; });
    audio.src = CONFIG.song;
  }
  try { await audio.play(); updateMusicUI(true); }
  catch (err) { if (audio.error) $('#music').hidden = true; else updateMusicUI(false); }
}
$('#musicBtn').onclick = async () => {
  if (!audio) return;
  if (audio.paused) { try { await audio.play(); updateMusicUI(true); } catch (e) {} }
  else { audio.pause(); updateMusicUI(false); }
};
$('#vol').oninput = e => { if (audio) audio.volume = +e.target.value; };

function unlockWebsite() {
  document.body.classList.remove('locked'); $('#nav').classList.add('show'); $('#enter').style.visibility = 'hidden';
}
$('#enter').addEventListener('click', async () => {
  unlockWebsite();
  await startMusic();
  $('#photo').scrollIntoView({behavior: 'smooth'});
});

/* ---------- lightbox ---------- */
let lastFocus = null;
function openLightbox(i, trigger) {
  const m = CONFIG.memories[i]; lastFocus = trigger;
  $('#lbImg').replaceChildren(safeImg(m.image, pad(i), m.caption));
  $('#lbCap').innerHTML = `<b>${pad(i)}</b> ${m.caption}`;
  $('#lb').classList.add('open'); $('#lbClose').focus();
}
function closeLb() { if (!$('#lb').classList.contains('open')) return; $('#lb').classList.remove('open'); lastFocus?.focus(); }
$('#lb').onclick = e => { if (!e.target.closest('figure')) closeLb(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); closeMenu(); } });

/* ---------- secret message ---------- */
function typeText(el, text, done) {
  if (REDUCED) { el.textContent = text; done(); return; }
  let i = 0; const t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(t); done(); } }, 45);
  timers.push(t);
}
$('#openBtn').onclick = () => {
  $('#openBtn').disabled = true; $('#env').classList.add('opening');          // button + lock fade, flap opens, light emerges
  later(() => { $('#env').classList.add('gone'); $('#letter').classList.add('show');   // letter rises and settles
    later(() => typeText($('#typed'), CONFIG.secretMessage.trim(), () => {
      later(() => $('#ps').classList.add('show'), 1000);
      later(() => $('#sfoot').classList.add('show'), 2600);
      later(() => $('#more').classList.add('show'), 3800);
    }), 1400);
  }, 2200);
};
$('#moreBtn').onclick = () => { $('#moreBtn').style.opacity = 0; $('#moreBtn').disabled = true; $('#moreText').classList.add('show'); };

/* ---------- replay (no page reload) ---------- */
$('#replay').onclick = () => {
  timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers.length = 0;
  $('#env').classList.remove('opening', 'gone'); $('#openBtn').disabled = false;
  $('#letter').classList.remove('show'); $('#typed').textContent = '';
  $$('.seq').forEach(el => el.classList.remove('show')); $('#moreBtn').style.opacity = ''; $('#moreBtn').disabled = false;
  $$('[data-r]').forEach(el => { el.classList.add('reveal'); el.classList.remove('in'); io.observe(el); });
  closeLb(); window.scrollTo({top: 0, behavior: 'smooth'});
};

/* ---------- scroll effects: section background + gentle parallax ---------- */
const secs = $$('[data-bg]'); let ticking = false;
function onScroll() {
  const mid = innerHeight / 2; let c = secs[0].dataset.bg;
  secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) c = s.dataset.bg; });
  $('#bg').style.backgroundColor = c;
  const fr = $('.frame').getBoundingClientRect(), q = Math.min(1, Math.max(0, (innerHeight - fr.top) / (innerHeight + fr.height)));
  $('#zoom').style.transform = `scale(${REDUCED ? 1.04 : 1.18 - .18 * q})`; ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
addEventListener('resize', onScroll); onScroll();

/* ---------- particles (20-35, tiny, slow; static if reduced motion) ---------- */
$$('canvas.particles').forEach(c => {
  const x = c.getContext('2d'); let w, h;
  const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; }; size(); addEventListener('resize', size);
  const ps = Array.from({length: 28}, () => ({x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + .3, s: Math.random() * .00012 + .00003, a: Math.random() * 6.28, g: Math.random() > .55}));
  (function tick(t) {
    x.clearRect(0, 0, w, h);
    ps.forEach(o => { if (!REDUCED) { o.y -= o.s * 16; if (o.y < 0) o.y = 1; }
      const al = .15 + .3 * Math.abs(Math.sin(t / 2600 + o.a));
      x.beginPath(); x.arc(o.x * w + (REDUCED ? 0 : Math.sin(t / 4000 + o.a) * 8), o.y * h, o.r, 0, 7);
      x.fillStyle = o.g ? `rgba(212,175,95,${al})` : `rgba(200,205,216,${al * .8})`; x.fill(); });
    if (!REDUCED) requestAnimationFrame(tick);
  })(0);
});