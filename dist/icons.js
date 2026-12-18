const iconPaths = {
  menu:'M3 8h18M3 16h18',close:'m6 6 12 12M18 6 6 18',
  search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
  bag:'M4 7h16l1 14H3L4 7zm4 1V6a4 4 0 0 1 8 0v2',
  prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',plus:'M12 4v16M4 12h16',
  pause:'M8 5v14M16 5v14',play:'m7 4 13 8-13 8z',minus:'M5 12h14',check:'m4 12 5 5L20 6'
};
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="' + iconPaths[name] + '"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
