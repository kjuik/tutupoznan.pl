// Language switch: both languages are in the page, the root's data-lang shows one.
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang button');
  var titles = {
    pl: 'TUTU Polscy Projektanci | Stary Browar Poznań',
    en: 'TUTU Polish Designers | Stary Browar Poznań'
  };

  function show(lang) {
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    document.title = titles[lang];
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === lang)); });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      show(b.dataset.set);
      try { localStorage.setItem('tutu-lang', b.dataset.set); } catch (e) {}
    });
  });
  show(root.getAttribute('data-lang') === 'en' ? 'en' : 'pl');
})();

// Targi carousel: endless in both directions, starts with the video in the centre.
(function () {
  var track = document.getElementById('targi-track');
  if (!track) return;
  var prev = document.getElementById('targi-prev');
  var next = document.getElementById('targi-next');
  var video = document.getElementById('targi-video');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = reduceMotion ? 'auto' : 'smooth';
  var GAP = 12;

  if (reduceMotion && video) { video.removeAttribute('autoplay'); video.pause(); }

  function step() { return track.firstElementChild.getBoundingClientRect().width + GAP; }

  // Shift the scroll position without the snap pulling it back.
  function jump(dx) {
    track.style.scrollSnapType = 'none';
    track.scrollLeft += dx;
    void track.offsetHeight;
    track.style.scrollSnapType = '';
  }

  // Moving a video in the DOM pauses it, so resume it afterwards.
  function keepPlaying(fn) {
    var playing = video && !video.paused;
    fn();
    if (playing) video.play().catch(function () {});
  }

  // When the view nears either end, carry a slide over from the far end.
  function normalize() {
    var st = step();
    var max = track.scrollWidth - track.clientWidth;
    keepPlaying(function () {
      while (track.scrollLeft < st * 0.75) { track.prepend(track.lastElementChild); jump(st); }
      while (track.scrollLeft > max - st * 0.75) { track.append(track.firstElementChild); jump(-st); }
    });
  }

  function centre(el) {
    jump(el.offsetLeft - track.offsetLeft - (track.clientWidth - el.offsetWidth) / 2 - track.scrollLeft);
  }

  prev.addEventListener('click', function () { normalize(); track.scrollBy({ left: -step(), behavior: behavior }); });
  next.addEventListener('click', function () { normalize(); track.scrollBy({ left: step(), behavior: behavior }); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
  });

  var settle;
  track.addEventListener('scroll', function () {
    clearTimeout(settle);
    settle = setTimeout(normalize, 160);
  }, { passive: true });

  var start = video || track.children[Math.floor(track.children.length / 2)];
  // Phones fire resize when the address bar hides; only re-centre on a real width change.
  var lastWidth = track.clientWidth;
  window.addEventListener('resize', function () {
    if (track.clientWidth === lastWidth) return;
    lastWidth = track.clientWidth;
    centre(start);
  });
  centre(start);
  if (document.readyState !== 'complete') window.addEventListener('load', function () { centre(start); });
})();
