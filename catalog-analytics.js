'use strict';

(() => {
  // The host also serves other projects with independent analytics settings.
  if (location.origin !== 'https://rkislov.github.io' ||
      !['/', '/index.html'].includes(location.pathname)) return;

  const id = Number(document.currentScript.dataset.counter);
  const key = 'rk:catalog:analytics:v1';
  const panel = document.querySelector('#consent');
  const settings = document.querySelector('#statistics');
  let active = false;
  function preference() {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function enable() {
    if (active) return;
    active = true;
    const queue = function () { (queue.a = queue.a || []).push(arguments); };
    queue.l = Date.now();
    window.ym = queue;
    queue(id, 'init', {
      url: location.origin + '/', referrer: '', webvisor: false, clickmap: false,
      trackLinks: false, trackHash: false, accurateTrackBounce: false, sendTitle: false
    });
    const lib = document.createElement('script');
    lib.async = true;
    lib.referrerPolicy = 'no-referrer';
    lib.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    document.head.append(lib);
  }

  function apply(choice) {
    panel.hidden = choice === 'yes' || choice === 'no';
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    if (choice === 'yes') enable();
    else if (active) {
      try { window.ym(id, 'destruct'); } finally { location.reload(); }
    }
  }

  settings.hidden = false;
  settings.addEventListener('click', () => {
    panel.hidden = false;
    settings.setAttribute('aria-expanded', 'true');
    panel.querySelector('button').focus();
  });
  for (const button of panel.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      try { localStorage.setItem(key, button.value); } catch { /* This page only. */ }
      apply(button.value);
    });
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(preference());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(preference());
  });
  apply(preference());
})();
