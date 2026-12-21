/* physicsatoz.com 화면 효과
   - [data-reveal]: 화면에 들어오면 아래에서 떠오르며 나타남
   - [data-stagger]: 자식 요소가 차례로 나타남
   - [data-hero]: 스크롤하면 첫 화면 글이 살짝 작아지며 흐려지고, 사진은 천천히 움직임
   - 헤더: 스크롤하면 아래 경계선이 생김 */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    var step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
    Array.prototype.forEach.call(group.children, function (el, i) {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--d', (i * step) + 'ms');
    });
  });

  var items = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  var header = document.querySelector('.site-header');
  var hero = document.querySelector('[data-hero]');
  var heroText = hero && hero.querySelector('[data-hero-text]');
  var heroImg = hero && hero.querySelector('[data-hero-img]');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (!reduce && hero) {
      var h = hero.offsetHeight || 1;
      var p = Math.min(Math.max(y / h, 0), 1);
      if (heroText) {
        heroText.style.opacity = String(1 - p * 1.2);
        heroText.style.transform = 'translateY(' + (p * 60) + 'px) scale(' + (1 - p * 0.06) + ')';
      }
      if (heroImg) heroImg.style.transform = 'translateY(' + (p * -40) + 'px) scale(' + (1 + p * 0.04) + ')';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
