(() => {
  const labels = {news: 'خبر', reports: 'تقرير', articles: 'مقال', investigations: 'تحقيق'};

  function card(article, className) {
    const image = article.img
      ? `<img src="${esc(article.img)}" alt="" loading="lazy">`
      : '';
    const label = labels[article.type];
    const title = `<h3>${esc(article.title)}</h3>`;
    const content = className === 'ed-tile'
      ? `<div><small>${label}</small>${title}${article.author ? `<small>${esc(article.author)}</small>` : ''}</div>`
      : `<span class="ed-shade"></span><div class="ed-copy"><span class="ed-tag">${label}</span>${title}${article.author ? `<small class="ed-byline">${esc(article.author)}</small>` : ''}</div>`;
    return `<a class="${className}" href="#journalism/${esc(article.id)}">${image}${content}</a>`;
  }

  function init() {
    const featured = document.getElementById('homeEditorial');
    const rail = document.getElementById('editorialRail');
    const next = document.getElementById('edNext');
    const previous = document.getElementById('edPrev');

    featured.innerHTML = card(ARTICLES[4], 'ed-hero') +
      `<div class="ed-side-stack">${card(ARTICLES[0], 'ed-side')}${card(ARTICLES[7], 'ed-side')}</div>`;
    rail.innerHTML = ARTICLES.map(article => card(article, 'ed-tile')).join('');

    const cards = Array.from(rail.children);
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const rtl = getComputedStyle(rail).direction === 'rtl';
    let inView = false;
    let pointerInside = false;
    let lastInteraction = 0;

    function move(direction) {
      if (rail.scrollWidth <= rail.clientWidth + 2) return;
      const railBounds = rail.getBoundingClientRect();
      const offset = card => {
        const bounds = card.getBoundingClientRect();
        return rtl ? bounds.right - railBounds.right : bounds.left - railBounds.left;
      };
      const atEnd = Math.abs(rail.scrollLeft) >= rail.scrollWidth - rail.clientWidth - 3;
      const atStart = Math.abs(rail.scrollLeft) < 3;
      const current = cards.reduce((best, item, index) =>
        Math.abs(offset(item)) < Math.abs(offset(cards[best])) ? index : best, 0);
      const index = direction > 0 && atEnd ? 0
        : direction < 0 && atStart ? cards.length - 1
        : Math.min(cards.length - 1, Math.max(0, current + direction));
      rail.scrollBy({
        left: offset(cards[index]),
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    }

    next.addEventListener('click', () => {
      lastInteraction = Date.now();
      move(1);
    });
    previous.addEventListener('click', () => {
      lastInteraction = Date.now();
      move(-1);
    });
    rail.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') pointerInside = true;
    });
    rail.addEventListener('pointerleave', () => { pointerInside = false; });
    rail.addEventListener('pointerdown', () => { lastInteraction = Date.now(); });
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    }, {threshold: 0.25}).observe(rail);
    setInterval(() => {
      if (inView && !document.hidden && !pointerInside && !rail.contains(document.activeElement) &&
          !reducedMotion.matches && Date.now() - lastInteraction > 7000) move(1);
    }, 4300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
