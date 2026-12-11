/* Only on the staging copy (staging.awesomemeets.com). Written by awesome-meets-app/stage.py. */
(function () {
  var real = window.fetch;
  // every "save" is answered here and goes nowhere; reading still works
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    if (/script\.google\.com\/macros\//.test(url) && method !== 'GET') {
      say('Staging: that was not saved or sent.');
      return new Promise(function (resolve) {
        setTimeout(function () {
          resolve(new Response(JSON.stringify({ ok: true, staging: true }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
        }, 600);
      });
    }
    return real.apply(this, arguments);
  };
  var tag;
  function say(text) {
    if (!tag) return;
    tag.firstChild.textContent = text + ' ';
    clearTimeout(say.t);
    say.t = setTimeout(function () { tag.firstChild.textContent = 'Staging: nothing here is saved. '; }, 4000);
  }
  function show() {
    tag = document.createElement('p');
    tag.setAttribute('style', 'position:fixed;left:12px;bottom:12px;z-index:2147483000;margin:0;padding:8px 14px;border-radius:14px;' +
      'background:#171717;color:#fff;font:600 13px/1.3 Inter,system-ui,sans-serif;box-shadow:0 10px 24px -10px rgba(0,0,0,.6);max-width:calc(100vw - 24px)');
    tag.appendChild(document.createTextNode('Staging: nothing here is saved. '));
    var a = document.createElement('a');
    a.href = '/app/';
    a.textContent = 'Members’ area';
    a.setAttribute('style', 'color:#FFD166;text-underline-offset:3px');
    tag.appendChild(a);
    document.body.appendChild(tag);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
