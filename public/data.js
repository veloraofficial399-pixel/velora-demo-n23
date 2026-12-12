/* Velora: the invitation shows the details from sample.js (window.WEDDING_DATA). */
(function () {
  var D = window.WEDDING_DATA; window.__SE = JSON.parse(JSON.stringify(D));
  window.LS_ELEGANCE_CLIENT = true; window.LS_ELEGANCE_DEMO = false;
  var f = window.fetch.bind(window);
  window.fetch = function (r, o) {
    var u = typeof r === 'string' ? r : (r && r.url) || String(r);
    if (/(^|\/)wedding\.json/.test(u)) return Promise.resolve(new Response(JSON.stringify(D), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    return f(r, o);
  };
})();
