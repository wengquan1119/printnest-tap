// PrintNest personal gift page. Each person gets a folder (gift/<name>/index.html) that sets window.GIFT, then loads this.
(function () {
  const G = Object.assign({ to: '', from: 'PrintNest', title_en: 'Merry Christmas', title_zh: '圣诞快乐',
    msg_en: '', msg_zh: '', photo: '', caption: '', video: '' }, window.GIFT || {});
  const $ = id => document.getElementById(id);
  document.title = (G.to ? G.title_en + ', ' + G.to : G.title_en) + ' · PrintNest';
  $('for').textContent = G.to ? 'For ' + G.to + ' 🎄 送给 ' + G.to : '';
  $('title').innerHTML = (G.to ? G.title_en + ',<br>' + esc(G.to) + '!' : G.title_en) + '<small>' + esc(G.title_zh) + '</small>';
  $('en').textContent = G.msg_en; $('zh').textContent = G.msg_zh; $('from').textContent = '— From ' + G.from + ' 🎁';
  $('cap').textContent = G.caption || (G.to ? 'Merry Christmas, ' + G.to : '');
  if (G.photo) $('pic').innerHTML = '<img alt="" src="' + encodeURI(G.photo) + '">';
  else $('pic').textContent = '你们的合照 · Your photo';
  if (G.video) { $('video').style.display = ''; $('video').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' +
    encodeURIComponent(G.video) + '?rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  // ---- snow
  const sc = $('snow'), sx = sc.getContext('2d'); let flakes = [];
  function size() { sc.width = fx.width = innerWidth; sc.height = fx.height = innerHeight;
    flakes = Array.from({ length: Math.round(innerWidth / 6) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2.4 + .6, s: Math.random() * .6 + .3, d: Math.random() * 6.28 })); }
  const fx = $('fx'), fc = fx.getContext('2d'); addEventListener('resize', size); size();
  let bits = [];
  (function tick() {
    sx.clearRect(0, 0, sc.width, sc.height); sx.fillStyle = 'rgba(255,255,255,.85)';
    for (const f of flakes) { f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .3; if (f.y > sc.height + 5) { f.y = -5; f.x = Math.random() * sc.width; }
      sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 6.28); sx.fill(); }
    fc.clearRect(0, 0, fx.width, fx.height);
    bits = bits.filter(b => b.y < fx.height + 20);
    for (const b of bits) { b.vy += .12; b.x += b.vx; b.y += b.vy; b.a += b.va;
      fc.save(); fc.translate(b.x, b.y); fc.rotate(b.a); fc.fillStyle = b.c; fc.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); fc.restore(); }
    requestAnimationFrame(tick);
  })();
  function confetti() {
    const r = $('gift').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ['#C8102E', '#F5C400', '#1E8A3A', '#F7F7F2', '#E0233F'];
    for (let i = 0; i < 160; i++) { const a = Math.random() * Math.PI - Math.PI, v = Math.random() * 9 + 4;
      bits.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, a: 0, va: Math.random() * .3 - .15,
        w: Math.random() * 6 + 4, h: Math.random() * 10 + 5, c: cols[i % cols.length] }); }
  }

  // ---- "We Wish You a Merry Christmas" (traditional) on a little music box
  let ac, muted = false, playing = null;
  const N = { D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33 };
  const SONG = [['D4',1],['G4',1],['G4',.5],['A4',.5],['G4',.5],['Fs4',.5],['E4',1],['E4',1],
                ['E4',1],['A4',1],['A4',.5],['B4',.5],['A4',.5],['G4',.5],['Fs4',1],['D4',1],
                ['D4',1],['B4',1],['B4',.5],['C5',.5],['B4',.5],['A4',.5],['G4',1],['E4',1],
                ['D4',.5],['D4',.5],['E4',1],['A4',1],['Fs4',1],['G4',2]];
  function play() {
    if (muted) return; ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    const out = ac.createGain(); out.gain.value = .22; out.connect(ac.destination); playing = out;
    let t = ac.currentTime + .15; const beat = .36;
    for (let k = 0; k < 2; k++) for (const [n, d] of SONG) { bell(N[n], t, d * beat, out); if (k === 0 && d >= 1) bell(N[n] / 2, t, d * beat, out, .35); t += d * beat; }
  }
  function bell(f, t, d, out, vol = 1) {
    for (const [m, g] of [[1, 1], [2, .35], [3, .12]]) { const o = ac.createOscillator(), e = ac.createGain();
      o.type = 'sine'; o.frequency.value = f * m; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g * vol, t + .01);
      e.gain.exponentialRampToValueAtTime(.0008, t + Math.max(d * 2.2, .5)); o.connect(e); e.connect(out); o.start(t); o.stop(t + Math.max(d * 2.2, .5) + .05); }
  }
  $('mute').onclick = () => { muted = !muted; $('mute').textContent = muted ? '🔇' : '🔊';
    if (muted && playing) { playing.disconnect(); playing = null; } };

  // ---- open the gift
  let opened = false;
  $('gift').onclick = () => {
    if (opened) return; opened = true; $('gift').classList.add('open'); $('hint').style.display = 'none';
    confetti(); play(); if (navigator.vibrate) navigator.vibrate(60);
    setTimeout(() => $('reveal').classList.add('show'), 650);
  };
  $('again').onclick = () => { if (playing) { playing.disconnect(); playing = null; } confetti(); play(); };
  $('share').onclick = async () => {
    const data = { title: document.title, text: (G.to ? 'A Christmas wish for ' + G.to : 'A Christmas wish') + ' 🎄', url: location.href };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); $('share').textContent = '已复制 Copied'; } } catch (e) {}
  };
})();
