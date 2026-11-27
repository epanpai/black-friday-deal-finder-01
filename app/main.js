// Deal Sleuth — wiring. Owns the page state (search, filters, sort), renders
// the list and the per-deal pages on hash routes, and keeps the controls in
// sync. No network: the deals come from data.js, loaded before this file.
//
//   #/            the finder, with search and filters
//   #/deal/<id>   one deal, with its evidence and store comparison
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

(function () {
  'use strict';

  var DATA = window.DEAL_SLEUTH;
  var F = window.DEAL_FILTERS;
  var V = window.DEAL_VIEWS;
  var app = document.getElementById('app');
  var stats = document.getElementById('stats');

  var state = { q: '', category: 'All', store: 'All', verdict: 'All', minOff: 0, sort: 'best' };

  function unique(values) {
    var seen = {};
    var out = [];
    values.forEach(function (v) { if (!seen[v]) { seen[v] = true; out.push(v); } });
    return out.sort();
  }

  var categories = unique(DATA.deals.map(function (d) { return d.category; }));
  var stores = unique(DATA.deals.map(function (d) { return d.store; }));
  var totals = F.totals(DATA.deals);

  function renderStats() {
    stats.innerHTML =
      '<span><strong>' + totals.count + '</strong> deals checked</span>' +
      '<span><strong>' + totals.lows + '</strong> new lows</span>' +
      '<span><strong>' + F.money(totals.totalSaving) + '</strong> total saving</span>' +
      '<span><strong>' + stores.length + '</strong> stores</span>' +
      '<span>Checked ' + V.escape(DATA.meta.checkedAt) + '</span>';
  }

  function renderList() {
    var shown = F.applyFilters(DATA.deals, state);
    app.innerHTML = V.listPage(shown, state, { categories: categories, stores: stores }) +
      V.comparisonBlock(DATA.comparisons) + V.methodBlock(DATA.verdictBands);
    document.title = 'Deal Sleuth — Black Friday Deal Finder 2026';
    var count = document.getElementById('count');
    count.textContent = shown.length + ' of ' + DATA.deals.length + ' deals shown';
    bindControls();
  }

  function bindControls() {
    var q = document.getElementById('q');
    var cat = document.getElementById('f-category');
    var store = document.getElementById('f-store');
    var verdict = document.getElementById('f-verdict');
    var minOff = document.getElementById('f-minoff');
    var sort = document.getElementById('f-sort');
    function refresh() {
      var shown = F.applyFilters(DATA.deals, state);
      document.getElementById('results').innerHTML = V.grid(shown);
      document.getElementById('count').textContent = shown.length + ' of ' + DATA.deals.length + ' deals shown';
      window.__shotReady = true;
    }
    q.addEventListener('input', function () { state.q = q.value; refresh(); });
    cat.addEventListener('change', function () { state.category = cat.value; refresh(); });
    store.addEventListener('change', function () { state.store = store.value; refresh(); });
    verdict.addEventListener('change', function () { state.verdict = verdict.value; refresh(); });
    minOff.addEventListener('change', function () { state.minOff = Number(minOff.value); refresh(); });
    sort.addEventListener('change', function () { state.sort = sort.value; refresh(); });
  }

  function render() {
    window.__shotReady = false;
    var match = location.hash.match(/^#\/deal\/([^/?]+)/);
    if (match) {
      var found = null;
      DATA.deals.forEach(function (d) { if (d.id === decodeURIComponent(match[1])) found = d; });
      document.title = (found ? found.name : 'Not found') + ' | Deal Sleuth';
      app.innerHTML = found ? V.detailPage(found, DATA.comparisons) : V.missing();
    } else {
      // The list route also takes filter presets, e.g. #/?verdict=new-low
      // or #/?q=dyson, so a filtered view has an address of its own.
      var query = location.hash.match(/^#\/\?(.*)$/);
      if (query) {
        var params = new URLSearchParams(query[1]);
        var v = params.get('verdict');
        if (v === 'new-low' || v === 'strong' || v === 'routine') state.verdict = v;
        var q = params.get('q');
        if (q !== null) state.q = q;
        var c = params.get('category');
        if (c !== null) state.category = c;
      }
      renderList();
    }
    window.scrollTo(0, 0);
    window.__shotReady = true;
  }

  renderStats();
  window.addEventListener('hashchange', render);
  render();
})();
