/**
 * Runtime behavior for the presentation.
 * - Elapsed timer with OKLCH color lerp (green → red over 30 min)
 * - Randomized shooting star particle system
 */

// ============================================================
// ELAPSED TIMER
// ============================================================
(function initTimer() {
  var start = Date.now();
  var DURATION = 30 * 60; // 30 minutes in seconds
  var timerEl = document.getElementById('exo-timer');
  if (!timerEl) return;
  var spanEl = timerEl.querySelector('span');

  // Perceptual color lerp in OKLCH
  // Green (#4ADE80) ≈ oklch(0.79 0.17 145)
  // Red   (#DC2626) ≈ oklch(0.55 0.22 27)
  // Lerping in OKLCH gives a perceptually uniform transition
  // that passes through warm amber/orange instead of muddy brown
  function lerpOklch(t) {
    t = Math.max(0, Math.min(1, t));
    // Ease-in: slow start, accelerates toward red
    t = t * t;
    var L = 0.79 - 0.24 * t;
    var C = 0.17 + 0.05 * t;
    var H = 145 - 118 * t;
    return 'oklch(' + L.toFixed(3) + ' ' + C.toFixed(3) + ' ' + H.toFixed(1) + ')';
  }

  // Set initial color immediately
  timerEl.style.color = lerpOklch(0);

  setInterval(function() {
    var elapsed = Math.floor((Date.now() - start) / 1000);
    var m = Math.floor(elapsed / 60);
    var s = elapsed % 60;
    spanEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;

    var t = Math.min(elapsed / DURATION, 1);
    timerEl.style.color = lerpOklch(t);
  }, 1000);
})();

// ============================================================
// SHOOTING STARS — RANDOMIZED PARTICLES
// ============================================================
(function initParticles() {
  var W = window.innerWidth;
  var H = window.innerHeight;
  window.addEventListener('resize', function() { W = window.innerWidth; H = window.innerHeight; });

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function spawnStar() {
    var el = document.createElement('div');
    el.className = 'shooting-star';

    // Random size (1-4px)
    var size = rand(1, 4);
    el.style.width = size + 'px';
    el.style.height = size + 'px';

    // Random amber/gold hue
    var hue = rand(40, 55);
    var lightness = rand(55, 75);
    var color = 'hsl(' + hue + ', 90%, ' + lightness + '%)';
    el.style.background = color;

    // Glow scales with size
    var glowSize = size * 2;
    var glowSizeOuter = size * 4;
    el.style.boxShadow = '0 0 ' + glowSize + 'px ' + (size * 0.6) + 'px ' + color +
      ', 0 0 ' + glowSizeOuter + 'px ' + (size * 1.2) + 'px rgba(232,200,32,0.2)';

    // Random start edge — favor top and left
    var edge = Math.random();
    var startX, startY;
    if (edge < 0.5) {
      startX = rand(-100, W);
      startY = rand(-80, -20);
    } else if (edge < 0.8) {
      startX = rand(-80, -20);
      startY = rand(-100, H * 0.6);
    } else {
      startX = rand(W, W + 80);
      startY = rand(-100, H * 0.4);
    }

    el.style.left = startX + 'px';
    el.style.top = startY + 'px';

    // Random angle (20-70 degrees from horizontal)
    var angle = rand(20, 70) * Math.PI / 180;
    var dirX = edge < 0.8 ? 1 : -1;
    var speed = rand(300, 900);
    var dx = Math.cos(angle) * speed * dirX;
    var dy = Math.sin(angle) * speed;

    // Random duration (1.5 - 5 seconds)
    var duration = rand(1500, 5000);

    // Tail (stretched transform)
    var scaleX = rand(1, 3);
    var rotDeg = Math.atan2(dy, dx) * 180 / Math.PI;
    el.style.transform = 'rotate(' + rotDeg + 'deg) scaleX(' + scaleX + ')';

    document.body.appendChild(el);

    // Animate with Web Animations API
    var totalDx = dx * (duration / 1000);
    var totalDy = dy * (duration / 1000);

    var anim = el.animate([
      { opacity: 0, transform: 'translate(0, 0) rotate(' + rotDeg + 'deg) scaleX(' + scaleX + ')' },
      { opacity: 0.9, offset: 0.08 },
      { opacity: 0.9, offset: 0.6 },
      { opacity: 0, transform: 'translate(' + totalDx + 'px, ' + totalDy + 'px) rotate(' + rotDeg + 'deg) scaleX(' + scaleX + ')' }
    ], {
      duration: duration,
      easing: 'linear',
      fill: 'forwards'
    });

    anim.onfinish = function() { el.remove(); };
  }

  // Spawn at random intervals (2-8 seconds apart)
  function scheduleNext() {
    var delay = rand(2000, 8000);
    setTimeout(function() {
      spawnStar();
      scheduleNext();
    }, delay);
  }

  // Spawn first one quickly
  setTimeout(spawnStar, rand(500, 1500));
  scheduleNext();
})();
