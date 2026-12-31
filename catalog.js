'use strict';

const theme = document.querySelector('#theme');
const root = document.documentElement;
function renderTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? 'Включить светлую тему' : 'Включить тёмную тему';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  try { localStorage.setItem('rk:theme', root.dataset.theme); } catch {}
});
renderTheme();
theme.hidden = false;

const search = document.querySelector('input[type=search]');
const filters = [...document.querySelectorAll('[data-filter]')];
const empty = document.querySelector('#empty');
const statusLine = document.querySelector('[role=status]');
const normalize = text => text.toLowerCase().replaceAll('ё', 'е').replace(/[-‑]/g, ' ').trim();
const projects = [...document.querySelectorAll('article')].map(card => ({
  card,
  text: normalize(card.dataset.keywords + ' ' + card.querySelector('.card-top').textContent + ' ' + card.querySelector('p').textContent)
}));
let category = 'all';

function update() {
  const words = normalize(search.value).split(/\s+/);
  let count = 0;
  for (const {card, text} of projects) {
    const matches = category === 'all' || card.dataset.kind === category;
    card.hidden = !matches || !words.every(word => text.includes(word));
    if (!card.hidden) count++;
  }
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  empty.hidden = count > 0;
  statusLine.textContent = 'Найдено проектов: ' + count;
}

for (const button of filters) {
  button.addEventListener('click', () => {
    category = button.dataset.filter;
    update();
  });
}
search.addEventListener('input', update);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.altKey && !event.metaKey && !event.ctrlKey && event.target !== search) {
    event.preventDefault();
    search.focus();
  }
});
empty.querySelector('button').addEventListener('click', () => {
  category = 'all';
  search.value = '';
  update();
  search.focus();
});
document.querySelector('.tools').hidden = false;
update();
