const byId = id => document.getElementById(id);
const materials = [
  { name: 'Textured stone', photo: 'stone', alt: 'Stone washbasin against warm wooden cabinetry', text: 'The irregular edge of a carved basin brings the grain of the stone into focus. Warm timber sets off its cooler, mineral tones.' },
  { name: 'Veined marble', photo: 'marble', alt: 'Marble vanity under soft ambient lighting', text: 'Fine veins draw the eye across a continuous slab. Gentle side lighting picks up the shifts between ivory and grey.' },
  { name: 'Porcelain tones', photo: 'porcelain', alt: 'Interior passage finished in pale stone-look tiles', text: 'A pale, stone-like pattern runs from tile to tile. Narrow joints give the passage a quiet, continuous rhythm.' }
];
const slides = [
  ['rug-interior.jpg','Rugs for a distinctive atmosphere','','Woven textures'],
  ['marble.webp','Lines in','marble.','Veined marble'],
  ['porcelain.webp','Light on','porcelain.','Porcelain tones']
];
let current = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer;
function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const [photo, first, second, label] = slides[current];
  document.querySelector('.scene').style.backgroundImage = 'url(images/' + photo + ')';
  const emphasis = document.createElement('em');
  emphasis.textContent = second;
  byId('title').replaceChildren(first);
  if (second) byId('title').append(document.createElement('br'), emphasis);
  byId('label').textContent = label;
  byId('counter').textContent = '0' + (current + 1) + ' / 03';
}
function schedule() {
  clearInterval(timer);
  if (!paused && !document.hidden && !document.querySelector('dialog[open]')) timer = setInterval(() => showSlide(current + 1), 8500);
  byId('pause').innerHTML = icon(paused ? 'play' : 'pause');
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
  card.innerHTML = '<img loading="lazy" src="images/' + item.photo + '.webp" alt="' + item.alt + '"><span>' + item.name + '<small>' + icon('plus') + '</small></span>';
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
const header = document.querySelector('header');
function updateHeader() {
  header.classList.toggle('solid', byId('top').getBoundingClientRect().bottom <= header.offsetHeight);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
const rooms = [
  ['living','The living room','Warm living room with a timber staircase','Pale stone tones and soft upholstery give the sculptural timber staircase room to stand out.'],
  ['dining','The kitchen','White kitchen island and pale tiles','Daylight picks out the polished edge of the island. A fine mosaic gives the wall behind it a smaller scale.'],
  ['room','The open plan','Timber flooring across a living and dining area','Timber underfoot connects the dining and sitting areas. A woven rug gives the sofa its own space.']
];
let room = 0;
function stepRoom(step) {
  room = (room + step + rooms.length) % rooms.length;
  const [photo, title, alt, caption] = rooms[room];
  byId('roomPhoto').src = 'images/' + photo + '.webp';
  byId('roomPhoto').alt = alt;
  byId('roomName').textContent = title;
  byId('roomCaption').textContent = caption;
}
byId('roomNext').onclick = () => stepRoom(1);
byId('roomPrev').onclick = () => stepRoom(-1);
const tones = [
  ['dining', 'White island in a pale tiled kitchen', 'Chalk white · polished surfaces and pale stone'],
  ['porcelain', 'Warm beige tiled passage', 'Warm sand · subtle grain and sandy undertones'],
  ['timber', 'Walnut island under a tiled backsplash', 'Walnut brown · deep grain and a pale backsplash']
];
const toneButtons = [...document.querySelectorAll('[data-tone]')];
for (const button of toneButtons) {
  button.onclick = () => {
    const [photo, alt, caption] = tones[Number(button.dataset.tone)];
    byId('tonePhoto').src = 'images/' + photo + '.webp';
    byId('tonePhoto').alt = alt;
    byId('toneCaption').textContent = caption;
    byId('preferred').value = button.textContent.trim();
    toneButtons.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
    byId('prepared').hidden = true;
  };
}
byId('brief').oninput = () => { byId('prepared').hidden = true; };
byId('brief').onsubmit = event => {
  event.preventDefault();
  const tone = byId('preferred').value;
  const preference = tone === 'Still exploring' ? 'I am still exploring colours.' : 'I am interested in ' + tone.toLowerCase() + ' tones.';
  byId('message').value = ['Hello Ceramic House, I am planning a project for my ' + byId('space').value.toLowerCase() + '.', preference, byId('notes').value.trim(), 'Could you help me explore suitable finishes?'].filter(Boolean).join(' ');
  byId('prepared').hidden = false;
  byId('copyStatus').textContent = '';
  byId('message').focus();
};
byId('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(byId('message').value);
    byId('copyStatus').textContent = 'Message copied.';
  } catch {
    byId('message').select();
    byId('copyStatus').textContent = 'Message selected. Use Copy to copy it.';
  }
};

byId('headerSearch').addEventListener('submit', event => {
  event.preventDefault();
  byId('search').value = byId('headerQuery').value.trim();
  search();
  byId('navigation').showModal();
  byId('search').focus();
  schedule();
});
