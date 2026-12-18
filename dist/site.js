const byId = id => document.getElementById(id);
const materials = [
  { name: 'Textured stone', photo: 'stone', alt: 'Stone washbasin against warm wooden cabinetry', text: 'The irregular edge of a carved basin brings the grain of the stone into focus. Warm timber sets off its cooler, mineral tones.' },
  { name: 'Veined marble', photo: 'marble', alt: 'Marble vanity under soft ambient lighting', text: 'Fine veins draw the eye across a continuous slab. Gentle side lighting picks up the shifts between ivory and grey.' },
  { name: 'Porcelain tones', photo: 'porcelain', alt: 'Interior passage finished in pale stone-look tiles', text: 'A pale, stone-like pattern runs from tile to tile. Narrow joints give the passage a quiet, continuous rhythm.' }
];
const slides = [
  ['hero','Stone in','stillness.','Textured stone'],
  ['marble','Lines in','marble.','Veined marble'],
  ['porcelain','Light on','porcelain.','Porcelain tones']
];
let current = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const [photo, first, second, label] = slides[current];
  document.querySelector('.scene').style.backgroundImage = 'url(images/' + photo + '.webp)';
  const emphasis = document.createElement('em');
  emphasis.textContent = second;
  byId('title').replaceChildren(first, document.createElement('br'), emphasis);
  byId('label').textContent = label;
  byId('counter').textContent = '0' + (current + 1) + ' / 03';
}
function schedule() {
  clearInterval(timer);
  if (!paused && !document.hidden && !document.querySelector('dialog[open]')) timer = setInterval(() => showSlide(current + 1), 8500);
  byId('pause').textContent = paused ? '▶' : 'Ⅱ';
  byId('pause').setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
}
byId('pause').onclick = () => { paused = !paused; schedule(); };
byId('next').onclick = () => { showSlide(current + 1); schedule(); };
byId('prev').onclick = () => { showSlide(current - 1); schedule(); };
document.addEventListener('visibilitychange', schedule);
schedule();
function openMaterial(item) {
  if (byId('navigation').open) byId('navigation').close();
  byId('detailTitle').textContent = item.name;
  byId('detailText').textContent = item.text;
  byId('detailImage').src = 'images/' + item.photo + '.webp';
  byId('detailImage').alt = item.alt;
  byId('detail').showModal();
  schedule();
}
for (const item of materials) {
  const card = document.createElement('button');
  card.className = 'card';
  card.innerHTML = '<img loading="lazy" src="images/' + item.photo + '.webp" alt="' + item.alt + '"><span>' + item.name + '<small aria-hidden="true">+</small></span>';
  card.onclick = () => openMaterial(item);
  byId('cards').append(card);
}
function search() {
  const query = byId('search').value.trim().toLowerCase();
  const matches = materials.filter(item => item.name.toLowerCase().includes(query));
  byId('results').replaceChildren();
  for (const item of matches) {
    const button = document.createElement('button');
    button.textContent = item.name;
    button.onclick = () => openMaterial(item);
    byId('results').append(button);
  }
  if (!matches.length) byId('results').textContent = 'No matching finishes.';
}
byId('search').oninput = search;
byId('openMenu').onclick = () => { byId('search').value = ''; search(); byId('navigation').showModal(); schedule(); };
document.querySelectorAll('[data-close], #navigation nav a').forEach(el => el.addEventListener('click', () => el.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(el => el.addEventListener('close', schedule));
