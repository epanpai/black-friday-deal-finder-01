// Deal Sleuth — the pages, as HTML strings. Every value is escaped before it
// goes into the page. A deal card shows the product, store, sale price, usual
// price, saving and percent off (computed), the verdict badge with its
// evidence, the source and check time, and the link to the store.

(function () {
  'use strict';

  var F = window.DEAL_FILTERS;
  var VERDICT_LABEL = { 'new-low': 'NEW LOW', strong: 'STRONG PRICE', routine: 'ROUTINE DEAL' };

  function escape(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; });
  }

  function card(d) {
    var pct = F.percentOff(d);
    var save = F.saving(d);
    return '<article class="card verdict-' + d.verdict + '">' +
      '<div class="card-top"><span class="chip">' + escape(d.category) + '</span>' +
      '<span class="chip store">' + escape(d.store) + '</span></div>' +
      '<h3><a href="#/deal/' + encodeURIComponent(d.id) + '">' + escape(d.name) + '</a></h3>' +
      '<p class="price"><span class="sale">' + F.money(d.sale) + '</span> ' +
      '<s class="usual">' + F.money(d.usual) + '</s></p>' +
      '<p class="save">Save ' + F.money(save) + ' (' + pct + '% off)</p>' +
      '<p class="verdict"><span class="badge">' + VERDICT_LABEL[d.verdict] + '</span> ' +
      '<span class="evidence">' + escape(d.evidence) + '</span></p>' +
      '<p class="meta">Checked ' + escape(window.DEAL_SLEUTH.meta.checkedAt) + ' · Source: ' + escape(d.source) + '</p>' +
      '<p class="actions"><a class="btn" href="' + escape(d.url) + '" target="_blank" rel="noopener">View at ' + escape(d.store) + ' &nearr;</a> ' +
      '<a class="btn ghost" href="#/deal/' + encodeURIComponent(d.id) + '">Details</a></p>' +
      '</article>';
  }

  function grid(deals) {
    if (deals.length === 0) {
      return '<p class="empty">No deal matches those filters. Clear the search or widen a filter.</p>';
    }
    return '<div class="grid">' + deals.map(card).join('') + '</div>';
  }

  function listPage(deals, state, counts) {
    var cats = ['All'].concat(counts.categories);
    var stores = ['All'].concat(counts.stores);
    function opts(list, current) {
      return list.map(function (v) {
        return '<option value="' + escape(v) + '"' + (v === current ? ' selected' : '') + '>' + escape(v) + '</option>';
      }).join('');
    }
    return '<section class="controls" aria-label="Search and filters">' +
      '<label class="search">Search <input id="q" type="search" placeholder="Try “Dyson”, “TV” or “watch”…" value="' + escape(state.q || '') + '"></label>' +
      '<label>Category <select id="f-category">' + opts(cats, state.category || 'All') + '</select></label>' +
      '<label>Store <select id="f-store">' + opts(stores, state.store || 'All') + '</select></label>' +
      '<label>Verdict <select id="f-verdict">' +
      '<option value="All"' + ((state.verdict || 'All') === 'All' ? ' selected' : '') + '>All verdicts</option>' +
      '<option value="new-low"' + (state.verdict === 'new-low' ? ' selected' : '') + '>New lows only</option>' +
      '<option value="strong"' + (state.verdict === 'strong' ? ' selected' : '') + '>Strong prices</option>' +
      '<option value="routine"' + (state.verdict === 'routine' ? ' selected' : '') + '>Routine deals</option>' +
      '</select></label>' +
      '<label>Min. discount <select id="f-minoff">' +
      '<option value="0"' + ((!state.minOff || state.minOff === 0) ? ' selected' : '') + '>Any</option>' +
      '<option value="25"' + (state.minOff === 25 ? ' selected' : '') + '>25% or more</option>' +
      '<option value="40"' + (state.minOff === 40 ? ' selected' : '') + '>40% or more</option>' +
      '<option value="50"' + (state.minOff === 50 ? ' selected' : '') + '>50% or more</option>' +
      '</select></label>' +
      '<label>Sort <select id="f-sort">' +
      '<option value="best"' + (state.sort === 'best' ? ' selected' : '') + '>Best deals first</option>' +
      '<option value="saving"' + (state.sort === 'saving' ? ' selected' : '') + '>Biggest saving ($)</option>' +
      '<option value="percent"' + (state.sort === 'percent' ? ' selected' : '') + '>Biggest discount (%)</option>' +
      '<option value="price"' + (state.sort === 'price' ? ' selected' : '') + '>Lowest price</option>' +
      '<option value="name"' + (state.sort === 'name' ? ' selected' : '') + '>Name A–Z</option>' +
      '</select></label>' +
      '</section>' +
      '<p class="count" id="count" aria-live="polite"></p>' +
      '<div id="results">' + grid(deals) + '</div>';
  }

  function comparisonBlock(comparisons) {
    var out = '<section class="compare"><h2>Same product, two (or more) stores</h2>' +
      '<p>Before you buy, see who is actually cheapest. Prices from the same check round, ' +
      escape(window.DEAL_SLEUTH.meta.checkedAt) + '.</p>';
    comparisons.forEach(function (c) {
      var rows = c.rows.map(function (r) {
        return '<tr><td>' + escape(r.store) + '</td><td class="num">' + F.money(r.price) + '</td><td>' + escape(r.note) + '</td></tr>';
      }).join('');
      out += '<h3>' + escape(c.product) + '</h3><table><thead><tr><th>Store</th><th>Price</th><th>Note</th></tr></thead><tbody>' +
        rows + '</tbody></table><p class="takeaway">' + escape(c.takeaway) + '</p>';
    });
    return out + '</section>';
  }

  function methodBlock(bands) {
    var items = bands.map(function (b) {
      return '<li><span class="badge">' + escape(b.label) + '</span> ' + escape(b.rule) + '</li>';
    }).join('');
    return '<section class="method"><h2>How a deal earns its badge</h2><ul>' + items + '</ul>' +
      '<p>Every price on this page was read in-session on 27 Nov 2026 from a deals source that names the ' +
      'store, or from the store\u2019s own product page. Two prices were corrected while checking: the MacBook Air ' +
      '13-inch M5 was $989 at Amazon on 23 Nov and is $1,049 today, so the page shows $1,049; and a roundup\u2019s ' +
      '$169.99 for the Sony WH-1000XM5 turned out to be a marketplace seller\u2019s price, while Best Buy\u2019s own ' +
      'listing is $288, so the page shows $288. Prices move during Black Friday week — re-check the store link ' +
      'before you buy.</p></section>';
  }

  function detailPage(d, comparisons) {
    var pct = F.percentOff(d);
    var save = F.saving(d);
    var comp = comparisons.filter(function (c) {
      return c.product === d.name || (d.name.indexOf('MacBook Air') === 0 && c.product.indexOf('MacBook Air') === 0) ||
        (d.name.indexOf('Dyson V9') === 0 && c.product.indexOf('Dyson V9') === 0);
    });
    var html = '<p><a href="#/">&larr; All deals</a></p>' +
      '<article class="detail verdict-' + d.verdict + '">' +
      '<p><span class="chip">' + escape(d.category) + '</span> <span class="chip store">' + escape(d.store) + '</span> ' +
      '<span class="badge">' + VERDICT_LABEL[d.verdict] + '</span></p>' +
      '<h1>' + escape(d.name) + '</h1>' +
      '<p class="price big"><span class="sale">' + F.money(d.sale) + '</span> <s class="usual">' + F.money(d.usual) + '</s></p>' +
      '<p class="save">Save ' + F.money(save) + ' — ' + pct + '% off the usual price.</p>' +
      '<h2>Is it really a deal?</h2><p>' + escape(d.evidence) + '</p>' +
      (d.note ? '<p class="note">' + escape(d.note) + '</p>' : '') +
      '<dl><dt>Store</dt><dd>' + escape(d.store) + '</dd>' +
      '<dt>Checked</dt><dd>' + escape(window.DEAL_SLEUTH.meta.checkedAt) + '</dd>' +
      '<dt>Read in</dt><dd>' + escape(d.source) + '</dd></dl>' +
      '<p><a class="btn" href="' + escape(d.url) + '" target="_blank" rel="noopener">View at ' + escape(d.store) + ' &nearr;</a></p>' +
      '</article>';
    if (comp.length) html += comparisonBlock(comp);
    return html;
  }

  function missing() {
    return '<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>';
  }

  window.DEAL_VIEWS = {
    listPage: listPage, grid: grid, detailPage: detailPage, missing: missing,
    comparisonBlock: comparisonBlock, methodBlock: methodBlock, escape: escape,
  };
})();
