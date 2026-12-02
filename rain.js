/* Unified binary rain + dark theme */
(function () {
  var css = [
    ':root { --bg: #08090a; --surface: rgba(18, 19, 22, 0.86); --text: #f2f2f4; --muted: #9a9aa1; --border: rgba(255, 255, 255, 0.12); color-scheme: dark; }',
    'html, body { background: var(--bg) !important; color: var(--text) !important; }',
    '#rain { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; display: block; pointer-events: none; opacity: 0.55; }',
    'header, main, footer { position: relative; z-index: 1; }',
    '.header { position: fixed; z-index: 100; }',
    '.menu-overlay { z-index: 101; }',
    '.tg-float { z-index: 90; }',
    '.hero-card, .price-card, .contact-card { background-color: rgba(17, 17, 17, 0.84); border: 1px solid var(--border); }',
    '.contact-form { background: rgba(28, 29, 33, 0.92); border: 1px solid var(--border); }',
    '.brand, .menu-toggle, .lang-switch { background: rgba(20, 21, 24, 0.78); color: var(--text); }',
    '.lang-btn.active { background: #fff; color: var(--dark); }',
    '.menu-toggle span { background: var(--text); }',
    '.tg-float { border: 1px solid var(--border); }',
    '.iphone-screen { color: #111; }',
    '.field input, .field select, .field textarea, .custom-select-trigger { background: rgba(255, 255, 255, 0.06); color: var(--text); }',
    '.custom-select-menu { background: #1c1d21; border-color: var(--border); box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45); }',
    '.cs-option:hover, .cs-option.selected { background: rgba(255, 255, 255, 0.09); }',
    '.field input::placeholder, .field textarea::placeholder { color: #6e6e73; }',
    '.submit-btn { background: #fff; color: var(--dark); }'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById('rain-theme-styles')) return;
    var styleEl = document.createElement('style');
    styleEl.id = 'rain-theme-styles';
    styleEl.textContent = css;
    (document.head || document.documentElement).appendChild(styleEl);
  }

  injectStyle();

  function initRain() {
    injectStyle();
    var cv = document.getElementById('rain');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var BG = '#08090a';
    var FADE = 'rgba(8,9,10,0.09)';
    var FS = 16;
    var INTERVAL = 1000 / 30;
    var FONT = '500 ' + FS + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

    var w = 0, h = 0, cols = 0, drops = [], speeds = [];
    var last = 0, raf = 0;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setup() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth || document.documentElement.clientWidth;
      h = window.innerHeight || document.documentElement.clientHeight;
      if (!w || !h) return;
      cv.width = Math.floor(w * dpr);
      cv.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = FONT;
      ctx.textBaseline = 'top';
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);
      cols = Math.ceil(w / FS);
      drops = [];
      speeds = [];
      for (var i = 0; i < cols; i++) {
        drops.push(-Math.random() * (h / FS));
        speeds.push(0.35 + Math.random() * 0.65);
      }
    }

    function step() {
      if (!w || !h) return;
      ctx.fillStyle = FADE;
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < cols; i++) {
        var y = drops[i] * FS;
        ctx.fillStyle = Math.random() < 0.22 ? 'rgba(245,245,247,0.95)' : 'rgba(142,142,147,0.55)';
        if (y > -FS) ctx.fillText(Math.random() < 0.5 ? '0' : '1', i * FS, y);
        drops[i] += speeds[i];
        if (y > h && Math.random() > 0.97) {
          drops[i] = -Math.random() * 10;
          speeds[i] = 0.35 + Math.random() * 0.65;
        }
      }
    }

    function loop(t) {
      raf = requestAnimationFrame(loop);
      if (t - last < INTERVAL) return;
      last = t;
      step();
    }
    function start() { if (!raf && !document.hidden && !reduce) raf = requestAnimationFrame(loop); }
    function stop()  { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function init() {
      stop();
      setup();
      if (reduce) { for (var k = 0; k < 90; k++) step(); } else { start(); }
    }

    var timer;
    window.addEventListener('resize', function () {
      var nw = window.innerWidth || document.documentElement.clientWidth;
      var nh = window.innerHeight || document.documentElement.clientHeight;
      if (nw === w && Math.abs(nh - h) < 150) return;
      clearTimeout(timer);
      timer = setTimeout(init, 150);
    });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

    init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRain);
  } else {
    initRain();
  }
})();