const menu = document.querySelector('#menu');
const toggle = document.querySelector('button.toggle');
const header = document.querySelector('header');
const floating = document.querySelector('a.float');
const desktop = matchMedia('(min-width: 768px)');
const first = menu.querySelector('button');
const last = menu.querySelector('.menu-foot a:last-child');
toggle.addEventListener('click', () => {
  menu.showModal();
  menu.scrollTop = 0;
  toggle.setAttribute('aria-expanded', 'true');
  menu.querySelector('nav a').focus({preventScroll:true});
});
first.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded','false');
  toggle.focus({preventScroll:true});
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  if (document.activeElement === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
});

const hero = document.querySelector('.hero');
const homePhoto = hero.querySelector('[data-wide-alt]');
function updateView() {
  for (const column of document.querySelectorAll("footer details")) {
    column.open = desktop.matches;
    const heading = column.querySelector("summary");
    heading.tabIndex = desktop.matches ? -1 : 0;
    heading.onclick = desktop.matches ? event => event.preventDefault() : null;
  }
  if (homePhoto) homePhoto.alt = desktop.matches ? homePhoto.dataset.wideAlt : homePhoto.dataset.mobileAlt;
}
updateView();
desktop.addEventListener('change', updateView);
if (floating) {
  new IntersectionObserver(([entry]) => {
    const beyond = entry.boundingClientRect.bottom <= 0;
    floating.hidden = !beyond;
    floating.inert = !beyond;
    header.classList.toggle('past-hero', beyond);
  }).observe(hero);
}

for (const strip of document.querySelectorAll('.film')) {
  const rail = strip.querySelector('.rail');
  const [back, next] = strip.querySelectorAll('button');
  const pictures = [...rail.children];
  const update = () => {
    back.disabled = rail.scrollLeft < 1;
    next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
    rail.tabIndex = rail.scrollWidth > rail.clientWidth ? 0 : -1;
  };
  const go = direction => {
    const distance = pictures[1].offsetLeft - pictures[0].offsetLeft;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({left:direction * distance, behavior: reduced ? 'instant' : 'smooth'});
  };
  back.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  rail.addEventListener('scroll',update,{passive:true});
  new ResizeObserver(update).observe(rail);
  update();
}

// Preview a local replacement in an existing picture without changing its geometry.
// The permanent image pipeline supplies the responsive sources on the next build.
window.hallmarkSlots = replacements => {
  for (const picture of document.querySelectorAll('picture[data-slot]')) {
    const value = replacements[picture.dataset.slot];
    if (!value) continue;
    const url = new URL(typeof value === 'string' ? value : value.src, document.baseURI);
    if (url.origin !== location.origin) continue;
    const image = picture.querySelector('img');
    picture.querySelectorAll('source').forEach(source => source.remove());
    image.removeAttribute('srcset');
    image.alt = value.alt || picture.dataset.alt;
    if (image === homePhoto) image.dataset.wideAlt = image.dataset.mobileAlt = image.alt;
    image.src = url.href;
  }
};
