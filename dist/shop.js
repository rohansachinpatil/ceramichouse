const samples = [
  { id:'chalk', name:'Chalk Vein', finish:'Ivory · fine veining' },
  { id:'sand', name:'Dune Strata', finish:'Sand · linear grain' },
  { id:'umber', name:'Fired Umber', finish:'Clay · soft texture' }
];
const quantities = {};
const shopElement = id => document.getElementById(id);
try {
  const saved = JSON.parse(localStorage.getItem('ceramic-sample-bag') || '{}');
  for (const sample of samples) {
    const n = saved?.[sample.id];
    if (Number.isInteger(n) && n > 0 && n <= 99) quantities[sample.id] = n;
  }
} catch {}
function updateBag() {
  const list = shopElement('bagItems');
  list.replaceChildren();
  let count = 0;
  for (const item of samples) {
    const qty = quantities[item.id] || 0;
    if (!qty) continue;
    count += qty;
    const row = document.createElement('div');
    row.className = 'bag-row';
    row.innerHTML = '<img src="images/'+item.id+'.webp" alt=""><span>'+item.name+'</span>';
    for (const [direction, amount] of [['minus',-1],['plus',1]]) {
      const button = document.createElement('button');
      button.innerHTML = icon(direction);
      button.setAttribute('aria-label',(amount < 0 ? 'Remove one ' : 'Add one ')+item.name);
      button.disabled = amount > 0 && qty >= 99;
      button.onclick = () => changeQuantity(item,amount);
      if (amount > 0) row.append(String(qty));
      row.append(button);
    }
    list.append(row);
  }
  if (!count) list.textContent = 'Your bag is empty. Explore the sample edit to add finishes.';
  shopElement('bagCount').textContent = count;
  shopElement('openBag').setAttribute('aria-label','Open sample bag, '+count+' samples');
  shopElement('bagEnquiry').hidden = !count;
}
function changeQuantity(item, change) {
  quantities[item.id] = Math.min(99, Math.max(0,(quantities[item.id] || 0) + change));
  try { localStorage.setItem('ceramic-sample-bag',JSON.stringify(quantities)); } catch {}
  updateBag();
}
for (const item of samples) {
  const article = document.createElement('article');
  article.innerHTML = '<div class="sample-photo"><img loading="lazy" src="images/'+item.id+'.webp" alt="'+item.finish+' sample"></div><h3>'+item.name+'</h3><p>'+item.finish+'</p>';
  const button = document.createElement('button');
  button.innerHTML = icon('bag')+' Add to bag';
  button.onclick = () => {
    changeQuantity(item,1);
    shopElement('bagStatus').textContent = item.name+' in bag: '+quantities[item.id];
    shopElement('bag').showModal();
  };
  article.append(button);
  shopElement('products').append(article);
}
updateBag();
shopElement('openBag').onclick = shopElement('footerBag').onclick = () => shopElement('bag').showModal();
shopElement('bagEnquiry').onclick = () => {
  const items = samples.filter(item => quantities[item.id]).map(item => item.name+' × '+quantities[item.id]);
  const notes = shopElement('notes');
  const existing = notes.value.split('\n').filter(line => !line.startsWith('Sample request: ')).join('\n').trim();
  notes.value = [existing,'Sample request: '+items.join(', ')+'.'].filter(Boolean).join('\n');
  shopElement('bag').close();
  shopElement('brief').requestSubmit();
  shopElement('prepared').scrollIntoView({block:'center'});
};
