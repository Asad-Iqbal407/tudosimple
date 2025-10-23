// include.js — fetch and inject partials (header/footer) into any element with data-include
(async function(){
  await new Promise(res => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', res, {once:true});
    } else { res(); }
  });

  const targets = Array.from(document.querySelectorAll('[data-include]'));
  await Promise.all(targets.map(async el => {
    const url = el.getAttribute('data-include');
    const resp = await fetch(url);
    const html = await resp.text();
    el.outerHTML = html; // replace placeholder with fetched fragment
  }));

  // signal that includes are ready so app.js can safely bind events
  window.dispatchEvent(new CustomEvent('includes:ready'));

  // If app.js has already defined initApp, call it.
  if (typeof window.initApp === 'function') window.initApp();
})();