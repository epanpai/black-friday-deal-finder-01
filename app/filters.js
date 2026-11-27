// Deal Sleuth — filtering and sorting. Pure functions over the deal list:
// every number shown (saving, percent off) is computed here from the two
// prices in data.js, so a card can never disagree with its own figures.

(function () {
  'use strict';

  function saving(d) {
    return Math.round((d.usual - d.sale) * 100) / 100;
  }

  function percentOff(d) {
    return Math.round(((d.usual - d.sale) / d.usual) * 1000) / 10;
  }

  function money(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function moneyShort(n) {
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  // state: { q, category, store, verdict, minOff, sort }
  function applyFilters(deals, state) {
    var q = (state.q || '').trim().toLowerCase();
    var shown = deals.filter(function (d) {
      if (q && (d.name + ' ' + d.store + ' ' + d.category).toLowerCase().indexOf(q) === -1) return false;
      if (state.category && state.category !== 'All' && d.category !== state.category) return false;
      if (state.store && state.store !== 'All' && d.store !== state.store) return false;
      if (state.verdict && state.verdict !== 'All' && d.verdict !== state.verdict) return false;
      if (state.minOff && percentOff(d) < state.minOff) return false;
      return true;
    });
    return sortDeals(shown, state.sort);
  }

  function sortDeals(list, sort) {
    var arr = list.slice();
    if (sort === 'saving') {
      arr.sort(function (a, b) { return saving(b) - saving(a) || a.name.localeCompare(b.name); });
    } else if (sort === 'percent') {
      arr.sort(function (a, b) { return percentOff(b) - percentOff(a) || a.name.localeCompare(b.name); });
    } else if (sort === 'price') {
      arr.sort(function (a, b) { return a.sale - b.sale || a.name.localeCompare(b.name); });
    } else if (sort === 'name') {
      arr.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else {
      // 'best': new lows first, then by dollars saved.
      var rank = { 'new-low': 0, strong: 1, routine: 2 };
      arr.sort(function (a, b) {
        return (rank[a.verdict] - rank[b.verdict]) || (saving(b) - saving(a)) || a.name.localeCompare(b.name);
      });
    }
    return arr;
  }

  function totals(deals) {
    var save = 0;
    var lows = 0;
    deals.forEach(function (d) { save += saving(d); if (d.verdict === 'new-low') lows += 1; });
    return { count: deals.length, lows: lows, totalSaving: Math.round(save * 100) / 100 };
  }

  window.DEAL_FILTERS = { saving: saving, percentOff: percentOff, money: money, moneyShort: moneyShort, applyFilters: applyFilters, sortDeals: sortDeals, totals: totals };
})();
