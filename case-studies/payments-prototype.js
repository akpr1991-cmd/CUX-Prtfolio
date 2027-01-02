/* Card Usage and Spend Analytics Platform: clickable prototype with a self-playing tour.
   Everything shown here is sample data. */
(function () {
  var W = 1440, H = 900, still = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Sample data ---------- */
  var BANKS = { A: 0, B: .25, C: .45 };                       // how much of the gap each bank has already closed
  var PRODUCTS = ['Credit', 'Debit', 'Prepaid'];
  var BM = { market: 'Market', best: 'Best in class', peer: 'Peer group' };
  var AREAS = [
    { n: 'Card use overall', q: 'Is the card used at all?', o: [12, 6, 2] },
    { n: 'In store', q: 'Tapped or inserted at a till', o: [9, 8, 1] },
    { n: 'Online', q: 'Websites, apps and saved cards', o: [18, 9, 1.5] },
    { n: 'Abroad', q: 'Used outside the home country', o: [6, 1, .2] },
    { n: 'Approvals', q: 'Does the payment go through?', o: [3, 3, .3] }
  ];
  function idle(a, t) { return { t: 'How long the unused cards have been open', r: [['Up to 1 month', a[0]], ['Up to 3 months', a[1]], ['Up to 6 months', a[2]], ['A year or more', a[3]]], n: 'Share of unused cards', w: t }; }
  function why(a, t) { return { t: 'Why payments are declined', r: [['Bank gave no reason', a[0]], ['Over the limit', a[1]], ['Wrong PIN or details', a[2]], ['Other', a[3]]], n: 'Share of declined payments', w: t }; }
  function part(r, t, n) { return { t: n || 'At home or abroad', r: r, n: 'Same measure, split by where the card is used', w: t }; }
  var OLD = 'Most unused cards were opened long ago. Waking them up matters more than sending out new ones.';
  var M = [
    [['Active cards', 'of all open cards', 83, 86, '%', idle([14, 19, 25, 42], OLD)], ['Spend per active card', 'per year', 2340, 2410, '$', part([['At home', 2010], ['Abroad', 330]], 'Most of the spend is at home, so that is where a small lift counts.')]],
    [['Active cards used in store', 'of total active', 94, 96, '%', idle([12, 20, 27, 41], OLD)], ['Active cards used contactless', 'of contactless enabled', 60, 71, '%', part([['At home', 63], ['Abroad', 38]], 'People tap at home but not when they travel.')]],
    [['Active cards used online', 'of total active', 72, 78, '%', idle([11, 17, 24, 48], 'Almost half of these cards have been open for a year or more and were never used online.')], ['Active cards saved with a merchant', 'of total active', 52, 61, '%', part([['At home', 50], ['Abroad', 21]], 'Cards are saved with local merchants far more than with foreign ones.')]],
    [['Active cards used abroad', 'of total active', 35, 38, '%', idle([18, 21, 23, 38], OLD)], ['Spend abroad per active card', 'per year', 590, 640, '$', part([['In store', 340], ['Online', 250]], 'Online spend abroad has the most room to grow.', 'In store or online')]],
    [['Approved in store', 'of all attempts', 96, 98, '%', why([31, 24, 29, 16], 'A third of declines come without a reason. That is the first thing to raise with the bank.')], ['Approved online', 'of all attempts', 88, 92, '%', why([44, 21, 12, 23], 'Many online declines come without a reason. That is the first thing to raise with the bank.')]]
  ];
  var WAVE = [-9, -7.4, -8, -6.1, -5.2, -5.8, -3.9, -3.1, -3.4, -1.6, -.9, 0];
  var TOP = {
    r: [['North America', 412], ['Asia Pacific', 356], ['Europe', 298], ['Latin America', 121], ['Middle East and Africa', 84]],
    c: [['Country A', 164], ['Country B', 92], ['Country C', 61], ['Country D', 39]],
    b: [['Bank A', 80], ['Bank B', 60], ['Bank C', 44]]
  };

  function measure(p, a, k) {
    var m = M[a][k], pc = m[4] === '%', f = pc ? 1 : [1, .55, .2][p];
    var v0 = m[2] * f + (pc ? [0, 1, -3][p] : 0), b0 = m[3] * f + (pc ? [0, 1, -3][p] : 0), v = v0 + (b0 - v0) * BANKS[st.bank];
    var to = { market: b0, best: pc ? b0 + (100 - b0) * .27 : b0 * 1.12, peer: v + (b0 - v) * .2 };
    return { n: m[0], of: m[1], v: v, to: to, b: to[st.bm], u: m[4], f: f, deep: m[5], opp: AREAS[a].o[p] * (k ? .4 : .6) * (to[st.bm] - v) / (b0 - v0) };
  }
  function areaSum(p, a) { return measure(p, a, 0).opp + measure(p, a, 1).opp; }
  function prodSum(p) { return AREAS.reduce(function (s, _, a) { return s + areaSum(p, a); }, 0); }
  function money(v) { return '$' + v.toFixed(1) + 'M'; }
  function fmt(v, u) { return u === '$' ? '$' + Math.round(v).toLocaleString('en-US') : Math.round(v) + '%'; }

  /* ---------- Screens ---------- */
  var st = {}, FIRST = { s: 'login', bank: 'C', bm: 'market', p: 0, a: 2, k: 0, drop: 0, region: -1, country: -1, tpl: -1, title: '', email: '' };
  function reset(o) { for (var k in FIRST) st[k] = FIRST[k]; for (k in o || {}) st[k] = o[k]; }
  reset();
  // A button: data-do holds what changes, as key=value pairs
  function B(cls, todo, html, id, extra) { return '<button type="button" class="' + cls + '" data-do="' + todo + '"' + (id ? ' data-id="' + id + '"' : '') + (extra || '') + '>' + html + '</button>'; }
  function num(v) { return '<span class="n" data-v="' + v.toFixed(1) + '">' + money(v) + '</span>'; }
  function bar(v, max) { return '<i class="bar"><u style="width:' + Math.max(1.5, v / max * 100).toFixed(1) + '%"></u></i>'; }
  var ICON = { up: 'M4 18 10 12l4 4 7-9M15 7h6v6', world: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18', card: 'M3 6h18v12H3zM3 10h18', score: 'M5 20V10M12 20V4M19 20v-7', deck: 'M4 4h16v11H4zM12 15v5M8 20h8', people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21c0-9 14-9 14 0M17 11a3 3 0 1 0-1-6M18 14c3 1 4 4 4 7' };
  function icon(n) { return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON[n] + '"/></svg>'; }

  function chart(m, w, h, big) {
    var pc = m.u === '%', s = WAVE.map(function (x) { return pc ? m.v + x * Math.min(1, (100 - m.v) / 12) : m.v * (1 + x / 70); });
    var all = s.concat([m.to.market, m.to.best, m.to.peer]), lo = Math.min.apply(0, all), hi = Math.max.apply(0, all), g = (hi - lo) * .12; lo -= g; hi += g;
    var R = big ? 170 : 128, x = function (i) { return 6 + i * (w - 6 - R) / 11; }, y = function (v) { return 14 + (hi - v) / (hi - lo) * (h - 50); };
    var ye = y(m.v), yb = y(m.b), gap = big ? 58 : 50; if (ye - yb < gap) { var c = (ye + yb) / 2; ye = c + gap / 2; yb = c - gap / 2; }
    var line = s.map(function (v, i) { return x(i).toFixed(1) + ' ' + y(v).toFixed(1); }).join('L');
    return '<svg class="ch" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + m.n + ', last 12 quarters. Now ' + fmt(m.v, m.u) + ', ' + BM[st.bm] + ' ' + fmt(m.b, m.u) + '">' +
      '<path d="M6 ' + (h - 32) + 'H' + (w - R) + '" stroke="#e5dfd9"/><path class="fill" d="M' + line + 'L' + x(11) + ' ' + (h - 32) + 'L6 ' + (h - 32) + 'Z" fill="#ff5f00" fill-opacity=".1"/>' +
      '<path class="bm" d="M6 ' + y(m.b) + 'H' + (w - R) + '" stroke="#1c1a18" stroke-width="2.5" stroke-dasharray="8 7"/>' +
      '<path class="ln" pathLength="1" d="M' + line + '" fill="none" stroke="#ff5f00" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle class="dot" cx="' + x(11) + '" cy="' + y(m.v) + '" r="8" fill="#ff5f00" stroke="#fff" stroke-width="3"/>' +
      '<g class="lb"><text x="' + (w - R + 18) + '" y="' + (yb + 4) + '" class="v">' + fmt(m.b, m.u) + '</text><text x="' + (w - R + 18) + '" y="' + (yb + 25) + '">' + BM[st.bm] + '</text><text x="' + (w - R + 18) + '" y="' + (ye + 4) + '" class="v">' + fmt(m.v, m.u) + '</text><text x="' + (w - R + 18) + '" y="' + (ye + 25) + '">Bank ' + st.bank + '</text></g>' +
      '<text x="6" y="' + (h - 6) + '">12 quarters ago</text><text x="' + (w - R) + '" y="' + (h - 6) + '" text-anchor="end">Now</text></svg>';
  }

  var NAV = [['home', 'Home'], ['sum', 'Opportunity'], ['top', 'Top opportunities'], ['score', 'Scorecard'], ['deck', 'Decks'], ['users', 'Users']];
  function shell(on, body, filters) {
    var f = '';
    if (filters) {
      var opts = Object.keys(BANKS).map(function (b) { return B(b === st.bank ? 'on' : '', 'bank=' + b + ';drop=0', 'Bank ' + b, 'bank' + b); }).join('');
      f = '<div class="fil"><span class="f"><small>Region</small>Asia Pacific</span><span class="f"><small>Country</small>Country A</span>' +
        '<span class="fw">' + B('f sel', 'drop=' + (st.drop ? 0 : 1), '<small>Bank</small>Bank ' + st.bank + '<em aria-hidden="true">▾</em>', 'bank', ' aria-expanded="' + !!st.drop + '"') + (st.drop ? '<span class="menu">' + opts + '</span>' : '') + '</span>' +
        '<span class="f"><small>Quarter</small>Q3</span><span class="seg" data-id="seg"><small>Compare with</small>' + Object.keys(BM).map(function (b) { return B('', 'bm=' + b, BM[b], 'bm-' + b, ' aria-pressed="' + (st.bm === b) + '"'); }).join('') + '</span></div>';
    }
    return '<div class="top"><b><i aria-hidden="true"></i>Portfolio Insights</b><nav aria-label="Modules">' + NAV.map(function (n) { return B('', 's=' + n[0] + (n[0] === 'top' ? ';region=-1;country=-1' : n[0] === 'deck' ? ';tpl=-1;title=' : ''), n[1], 'nav-' + n[0], n[0] === on ? ' aria-current="page"' : ''); }).join('') + '</nav><span class="me">AM</span></div>' + f + '<div class="body">' + body + '</div>';
  }
  function crumbs(l) { return '<p class="cr">' + l.map(function (c, i) { return c[1] ? B('', c[1], c[0]) : '<b>' + c[0] + '</b>'; }).join('<em aria-hidden="true">/</em>') + '</p>'; }

  var S = {
    login: function () {
      return '<div class="login"><div class="art" aria-hidden="true"><u style="height:22%"></u><u style="height:34%"></u><u style="height:30%"></u><u style="height:48%"></u><u style="height:62%"></u><u style="height:84%"></u></div><div class="form"><p class="k">Portfolio Insights</p><h3>See how every card portfolio is doing</h3>' +
        '<p class="lab">Work email</p><div class="inp" data-id="email"><span data-type="email">' + st.email + '</span><s></s></div>' + B('go', 's=home', 'Sign in', 'signin') + B('ghost', 's=home', 'Use single sign-on') + '</div></div>';
    },
    home: function () {
      var c = [['sum', 'up', 'Opportunity by product', 'Start with one bank and follow the number down.'], ['sum', 'card', 'Opportunity by card tier', 'The same view, from standard to premium cards.'], ['top', 'world', 'Top opportunities', 'Compare regions, countries and banks.'], ['score', 'score', 'Scorecard', 'Last year, the target and where we are now.'], ['deck', 'deck', 'Deck builder', 'Turn a finding into slides for a bank.'], ['users', 'people', 'User management', 'Choose who sees which places.']];
      return shell('home', '<div class="hi"><h3>Welcome back, Alex</h3><p>Pick up where you left off, or open a module.</p></div><div class="mods">' + c.map(function (m, i) { return B('mod', 's=' + m[0] + (m[0] === 'top' ? ';region=-1;country=-1' : ''), icon(m[1]) + '<b>' + m[2] + '</b><span>' + m[3] + '</span>', 'mod' + i); }).join('') + '</div><p class="quick"><b>Quick links</b><span>User guide</span><span>Glossary</span><span>Bookmarks</span></p>');
    },
    sum: function () {
      var t = PRODUCTS.map(function (_, p) { return prodSum(p); }), all = t[0] + t[1] + t[2], sums = AREAS.map(function (_, a) { return areaSum(0, a) + areaSum(1, a) + areaSum(2, a); }), mx = Math.max.apply(0, sums);
      return shell('sum', '<div class="h"><h3>Account summary</h3><p>▲ means the opportunity grew since last quarter</p></div><div class="g4"><div class="tile hot" data-id="total"><small>Total yearly opportunity</small><strong>' + num(all) + '</strong><span>▲ 6%</span></div>' +
        t.map(function (v, p) { return B('tile', 's=prod;p=' + p, '<small>' + PRODUCTS[p] + '</small><strong>' + num(v) + '</strong><span>' + ['▲ 8%', '▲ 4%', '▼ 2%'][p] + '</span><em>Open</em>', 'prod' + p); }).join('') + '</div>' +
        '<div class="g2"><div class="pan"><h4>Where it sits</h4>' + AREAS.map(function (a, i) { return '<p class="row">' + a.n + '<b>' + money(sums[i]) + '</b>' + bar(sums[i], mx) + '</p>'; }).join('') + '</div><div class="pan"><h4>Consumer and small business</h4><p class="stack" aria-hidden="true"><u style="width:62%"></u><u style="width:38%"></u></p><p class="lg"><span><i></i>Consumer<b>62%</b></span><span><i></i>Small business<b>38%</b></span></p><h4 style="margin-top:34px">Compared with last quarter</h4><p class="row">This quarter<b>' + money(all) + '</b>' + bar(1, 1) + '</p><p class="row dim">Last quarter<b>' + money(all / 1.06) + '</b>' + bar(1 / 1.06, 1) + '</p></div></div>', 1);
    },
    prod: function () {
      var v = AREAS.map(function (_, a) { return areaSum(st.p, a); }), mx = Math.max.apply(0, v);
      return shell('sum', crumbs([['Account summary', 's=sum'], [PRODUCTS[st.p]]]) + '<div class="h"><h3>' + PRODUCTS[st.p] + ', ' + num(prodSum(st.p)) + '</h3><p>Five areas, always in the same order</p></div><div class="areas">' + AREAS.map(function (a, i) { return B('area' + (v[i] === mx ? ' max' : ''), 's=area;a=' + i, '<b>' + a.n + '</b><span>' + a.q + '</span>' + bar(v[i], mx) + '<strong>' + num(v[i]) + '</strong>', 'area' + i); }).join('') + '</div>', 1);
    },
    area: function () {
      return shell('sum', crumbs([['Account summary', 's=sum'], [PRODUCTS[st.p], 's=prod'], [AREAS[st.a].n]]) + '<div class="h"><h3>' + AREAS[st.a].n + ', ' + num(areaSum(st.p, st.a)) + '</h3><p>The measures behind the number</p></div><div class="g2 t">' + [0, 1].map(function (k) { var m = measure(st.p, st.a, k); return B('pan ms', 's=meas;k=' + k, '<span class="mh"><b>' + m.n + '<small>' + m.of + '</small></b><strong>' + money(m.opp) + '<small>to gain</small></strong></span>' + chart(m, 600, 300) + '<em>Look closer</em>', 'meas' + k); }).join('') + '</div>', 1);
    },
    meas: function () {
      var m = measure(st.p, st.a, st.k), d = m.b - m.v;
      return shell('sum', crumbs([['Account summary', 's=sum'], [PRODUCTS[st.p], 's=prod'], [AREAS[st.a].n, 's=area'], [m.n]]) + '<div class="h"><h3>' + m.n + '</h3><p>' + m.of + '</p></div><div class="g31"><div class="pan" data-id="chart">' + chart(m, 860, 400, 1) + '</div><div class="side"><div class="tile hot" data-id="gain"><small>To gain in a year</small><strong>' + num(m.opp) + '</strong><span>by closing the gap</span></div><div class="tile"><small>Gap to ' + BM[st.bm].toLowerCase() + '</small><strong>' + (m.u === '%' ? Math.max(1, Math.round(m.b) - Math.round(m.v)) + (Math.round(m.b) - Math.round(m.v) > 1 ? ' points' : ' point') : fmt(d, '$')) + '</strong></div>' + B('go', 's=cause', 'See the reason', 'why') + '</div></div>', 1);
    },
    cause: function () {
      var m = measure(st.p, st.a, st.k), d = m.deep, mx = Math.max.apply(0, d.r.map(function (r) { return r[1]; }));
      return shell('sum', crumbs([['Account summary', 's=sum'], [PRODUCTS[st.p], 's=prod'], [AREAS[st.a].n, 's=area'], [m.n, 's=meas'], ['Reason']]) + '<div class="h"><h3>' + d.t + '</h3><p>' + d.n + '</p></div><div class="g31"><div class="pan big" data-id="cause">' + d.r.map(function (r) { return '<p class="row' + (r[1] === mx ? '' : ' dim') + '">' + r[0] + '<b>' + fmt(r[1] * (m.u === '$' ? m.f : 1), m.u) + '</b>' + bar(r[1], mx) + '</p>'; }).join('') + '</div><div class="side"><div class="tile dark" data-id="so"><small>What this tells you</small><p>' + d.w + '</p></div>' + B('go', 's=deck;tpl=-1;title=', 'Put this in a deck', 'todeck') + '</div></div>', 1);
    },
    top: function () {
      function col(h, l, sel, key, on) { var mx = l[0][1]; return '<div class="pan col' + (on ? '' : ' off') + '" data-id="col-' + key + '"><h4>' + h + '</h4>' + (on ? l.map(function (r, i) { return B('pick' + (sel === i ? ' on' : ''), key === 'region' ? 'region=' + i + ';country=-1' : key === 'country' ? 'country=' + i : 's=sum;bank=' + 'ABC'[i], '<span>' + r[0] + '</span><b>$' + r[1] + 'M</b>' + bar(r[1], mx), key + i); }).join('') : '<p class="hint">' + (key === 'country' ? 'Choose a region' : 'Choose a country') + '</p>') + '</div>'; }
      return shell('top', '<div class="h"><h3>Where should I look first?</h3><p>Yearly opportunity, largest first</p></div><div class="g3">' + col('Regions', TOP.r, st.region, 'region', 1) + col('Countries', TOP.c, st.country, 'country', st.region >= 0) + col('Banks', TOP.b, -1, 'bk', st.country >= 0) + '</div>');
    },
    score: function () {
      var R = [['Active cards', 81, 84, 84, 83], ['Active cards used abroad', 31, 36, 35, 35], ['Saved with a merchant', 47, 58, 55, 52], ['Used contactless', 52, 70, 63, 60]];
      return shell('score', '<div class="h"><h3>Scorecard, Bank A</h3><p>Is the plan working?</p></div><div class="pan" data-id="score"><table><thead><tr><th>Measure</th><th>Last year</th><th>Market</th><th>Target</th><th>Year to date</th><th>On the way to target</th></tr></thead><tbody>' + R.map(function (r) { var d = Math.min(1, (r[4] - r[1]) / (r[3] - r[1])); return '<tr><th scope="row">' + r[0] + '</th><td>' + r[1] + '%</td><td>' + r[2] + '%</td><td>' + r[3] + '%</td><td><b>' + r[4] + '%</b></td><td class="pg">' + bar(d, 1) + '<span>' + (d === 1 ? '✓ Reached' : Math.round(d * 100) + '%') + '</span></td></tr>'; }).join('') + '</tbody></table></div>');
    },
    deck: function () {
      var T3 = [['Bank review', 'The full story, from total to reason'], ['One opportunity', 'A single finding, ready to discuss'], ['Quarterly update', 'What changed since last time']];
      return shell('deck', '<div class="h"><h3>Build a deck</h3><p>1 template, 2 title, 3 download</p></div><div class="g3">' + T3.map(function (t, i) { return B('tpl' + (st.tpl === i ? ' on' : ''), 'tpl=' + i, '<i class="s s' + i + '" aria-hidden="true"><u></u><u></u><u></u></i><b>' + t[0] + '</b><span>' + t[1] + '</span>', 'tpl' + i, ' aria-pressed="' + (st.tpl === i) + '"'); }).join('') + '</div><div class="mk' + (st.tpl < 0 ? ' off' : '') + '"><div><p class="lab">Title of the deck</p><div class="inp" data-id="title"><span data-type="title">' + (st.title || (st.tpl < 0 ? '' : 'Bank A review')) + '</span><s></s></div></div>' + B('go', 's=done', 'Create the deck', 'make', st.tpl < 0 ? ' disabled' : '') + '</div>');
    },
    done: function () {
      return shell('deck', '<div class="h"><h3>' + (st.title || 'Bank A review') + '</h3><p>Check the slides before you share them</p></div><div class="slides" data-id="slides"><div><i><b>' + (st.title || 'Bank A review') + '</b><small>Q3</small></i><span>1. Title</span></div><div><i><small>To gain in a year</small><strong>$80.0M</strong></i><span>2. The total</span></div><div><i class="sb"><u style="height:42%"></u><u style="height:38%"></u><u class="x" style="height:78%"></u><u style="height:24%"></u><u style="height:16%"></u></i><span>3. Where it sits</span></div><div><i>' + chart({ n: 'Active cards used online', v: 72, b: 78, u: '%', to: { market: 78, best: 84, peer: 73 } }, 560, 300) + '</i><span>4. The gap</span></div></div><div class="load"><p class="ld">Creating the slides</p><i><u></u></i><p class="ok"><b>✓ Your deck is ready</b><span>' + B('go', 's=score', 'See the scorecard', 'toscore') + '</span></p></div>');
    },
    users: function () {
      var U = [['Alex Morgan', 'All modules', ['Asia Pacific']], ['Sam Lee', 'Opportunity, Decks', ['Country A', 'Country B', '+3']], ['Priya Nair', 'Scorecard', ['Europe', 'Latin America']], ['Chris Osei', 'Opportunity, Scorecard', ['Country D']]];
      return shell('users', '<div class="h"><h3>User management</h3><p>A whole region shows as one label, part of a region as countries</p></div><div class="pan"><table><thead><tr><th>Name</th><th>Modules</th><th>Can see</th></tr></thead><tbody>' + U.map(function (u) { return '<tr><th scope="row">' + u[0] + '</th><td>' + u[1] + '</td><td class="pl">' + u[2].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</td></tr>'; }).join('') + '</tbody></table></div>');
    }
  };
  var INFO = {
    login: ['Sign in', 'Click Sign in to start.'], home: ['Home', 'Each job has its own module. Open any of them.'], sum: ['Account summary', 'Change the bank or the benchmark, then open a product.'], prod: ['Product', 'The longest bar is the best place to start.'], area: ['Area', 'Open a measure to look closer.'],
    meas: ['Measure', 'Switch the benchmark and watch the gap change.'], cause: ['Reason', 'This is the end of the trail. Use the path at the top to go back.'], top: ['Top opportunities', 'Choose a region, then a country, then a bank.'], score: ['Scorecard', 'Follow up on what was agreed.'], deck: ['Deck builder', 'Pick a template to start.'], done: ['Deck', 'Slides, ready to share.'], users: ['User management', 'Who can see which places.']
  };

  /* ---------- Guided tour: c chapter, say words, at focus, z zoom, hit what the cursor clicks, type [field, text] ---------- */
  var CH = [['Sign in', {}], ['Pick a bank', { s: 'home' }], ['Drill down', { s: 'sum', bank: 'A' }], ['Compare', { s: 'meas', bank: 'A' }], ['Find the reason', { s: 'cause', bank: 'A' }], ['Build a deck', { s: 'deck', bank: 'A' }], ['Follow up', { s: 'score', bank: 'A' }], ['Where to look', { s: 'home', bank: 'A' }]];
  var T = [
    { c: 0, say: 'One sign-in for the whole suite.', at: 'email', z: 1.45, type: ['email', 'alex.morgan@company.com'], hit: 'signin' },
    { c: 1, say: 'Every job has its own module. We start with one bank.', hit: 'mod0' },
    { c: 1, say: 'This is Bank C. Let’s look at another bank.', at: 'bank', z: 1.5, hit: 'bank' },
    { c: 1, say: 'Choose Bank A, and every number follows.', at: 'bank', z: 1.5, hit: 'bankA' },
    { c: 2, say: 'How much? $80 million a year, the first thing you see.', at: 'total', z: 1.6 },
    { c: 2, say: 'Credit holds the most. Open it.', at: 'prod0', z: 1.3, hit: 'prod0' },
    { c: 2, say: 'Which area? Online has the longest bar.', at: 'area2', z: 1.15, hit: 'area2' },
    { c: 2, say: 'Two measures sit behind it. Take the one with more to gain.', at: 'meas0', z: 1.3, hit: 'meas0' },
    { c: 3, say: 'Twelve quarters of history, against the market. Bank A is growing, but still behind.', at: 'chart', z: 1.25 },
    { c: 3, say: 'How far from the best? Switch the benchmark.', at: 'seg', z: 1.35, hit: 'bm-best' },
    { c: 3, say: 'The line stays. The gap, and its value, grow.', at: 'gain', z: 1.3 },
    { c: 3, say: 'Back to the market, the fairer comparison here.', at: 'seg', z: 1.2, hit: 'bm-market' },
    { c: 3, say: 'Now the last question: why?', at: 'why', z: 1.2, hit: 'why' },
    { c: 4, say: 'Almost half of the unused cards have been open for a year or more.', at: 'cause', z: 1.35 },
    { c: 4, say: 'A number became a reason someone can act on. Take it to the bank.', at: 'so', z: 1.4, hit: 'todeck' },
    { c: 5, say: 'Pick a template.', at: 'tpl1', z: 1.2, hit: 'tpl1' },
    { c: 5, say: 'Give it a title, and create it.', at: 'title', z: 1.3, type: ['title', 'Waking up unused cards'], hit: 'make' },
    { c: 5, say: 'The slides fill themselves with what we just found.', at: 'slides', z: 1, hold: 2600, hit: 'toscore' },
    { c: 6, say: 'Later, the scorecard shows if the plan is working.', at: 'score', z: 1, hold: 900 },
    { c: 7, say: 'And if you don’t know where to start? Open Top opportunities.', at: 'nav-top', z: 1.2, hit: 'nav-top' },
    { c: 7, say: 'Compare regions first.', at: 'col-region', z: 1.25, hit: 'region1' },
    { c: 7, say: 'Then countries.', at: 'col-country', z: 1.2, hit: 'country0' },
    { c: 7, say: 'And you arrive at the bank with the most to gain.', at: 'col-bk', z: 1.25, hit: 'bk0' }
  ];

  var CSS = '.pp{font:400 16px/1.5 Inter,system-ui,sans-serif;color:#1c1a18}.pp *{box-sizing:border-box}.pp-win{border-radius:16px;overflow:hidden;background:#141413;box-shadow:0 24px 70px rgba(40,20,5,.28)}.pp-bar{display:flex;align-items:center;gap:7px;height:34px;padding:0 14px;color:#cfc7bf;font-size:13px}.pp-bar i{width:10px;height:10px;border-radius:50%;background:#5a534d}.pp-bar span{margin:0 auto;padding-right:44px}' +
    '.pp-prog{height:4px;background:#2b2826}.pp-prog u{display:block;height:100%;width:0;background:linear-gradient(90deg,#eb001b,#ff5f00,#f79e1b);transition:width .8s}' +
    '.pp-stage{position:relative;overflow:hidden;background:#f6f3f0;outline-offset:-3px}.pp-stage[data-mode=free]{overflow:auto}.pp-world{position:relative;overflow:hidden}.pp-cam{position:absolute;left:0;top:0;width:1440px;height:900px;transform-origin:0 0}.pp-stage[data-mode=tour] .pp-cam{transition:transform 1.1s cubic-bezier(.45,.05,.2,1)}' +
    '.pp-app{position:absolute;inset:0;background:#f6f3f0;font-size:18px;line-height:1.4;color:#1c1a18;outline:none;overflow:hidden}.pp-app p,.pp-app h3,.pp-app h4{margin:0;max-width:none;color:inherit}.pp-app button{font:inherit;color:inherit;text-align:left;border:0;background:none;cursor:pointer;padding:0}.pp-app button:focus-visible{outline:4px solid #1c1a18;outline-offset:3px}.pp-app small{font-size:15px;font-weight:400;color:#655e58;display:block}.pp-app h3{font-size:34px;font-weight:600;letter-spacing:-.03em;line-height:1.2}.pp-app h4{font-size:19px;font-weight:600;letter-spacing:-.01em;margin-bottom:16px}' +
    '.pp-app .top{display:flex;align-items:center;gap:40px;height:72px;padding:0 40px;background:#141413;color:#fff}.pp-app .top>b{display:flex;align-items:center;gap:12px;font-size:20px;font-weight:600}.pp-app .top>b i{width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#eb001b,#ff5f00 55%,#f79e1b)}.pp-app nav{display:flex;gap:6px;flex:1}.pp-app nav button{padding:10px 16px;border-radius:99px;font-size:17px;color:#d8d0c8}.pp-app nav button:not([aria-current]):hover{background:#2f2b28;color:#fff}.pp-app nav [aria-current]{background:#fff;color:#141413;font-weight:600}.pp-app .me{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#f79e1b;color:#141413;font-size:15px;font-weight:600}' +
    '.pp-app .fil{position:relative;z-index:3;display:flex;gap:12px;align-items:stretch;padding:16px 40px;background:#fff;border-bottom:1px solid #e5dfd9}.pp-app .f{display:block;position:relative;min-width:128px;padding:8px 16px!important;border-radius:12px;background:#f6f3f0!important;font-weight:600!important;font-size:17px}.pp-app .f small,.pp-app .seg small{font-size:14px}.pp-app .fw{position:relative}.pp-app .sel{min-width:160px;box-shadow:inset 0 0 0 2px #ff5f00}.pp-app .sel em{position:absolute;right:14px;bottom:9px;font-style:normal;color:#b83a00}.pp-app .menu{position:absolute;left:0;top:72px;width:220px;padding:8px;border-radius:14px;background:#fff;box-shadow:0 18px 50px rgba(40,20,5,.28);animation:pp-drop .25s}.pp-app .menu button{display:block;width:100%;padding:12px 14px;border-radius:9px}.pp-app .menu button:hover,.pp-app .menu .on{background:#ffe9d9}@keyframes pp-drop{from{opacity:0;transform:translateY(-10px)}}' +
    '.pp-app .seg{display:flex;align-items:center;gap:4px;margin-left:auto;padding:0 8px 0 16px;border-radius:12px;background:#f6f3f0}.pp-app .seg small{margin-right:8px}.pp-app .seg button{padding:10px 14px;border-radius:9px;font-size:16px}.pp-app .seg [aria-pressed=true]{background:#141413;color:#fff;font-weight:600}' +
    '.pp-app .body{padding:28px 40px}.pp-app .cr{display:flex;gap:10px;font-size:17px;margin-bottom:10px!important}.pp-app .cr button{color:#b83a00;text-decoration:underline;text-underline-offset:4px}.pp-app .cr em{font-style:normal;color:#8a817a}.pp-app .cr b{font-weight:600}.pp-app .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:24px}.pp-app .h p{color:#655e58}' +
    '.pp-app .g4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.pp-app .g2,.pp-app .g3{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px}.pp-app .g3{grid-template-columns:repeat(3,1fr);margin-top:0}.pp-app .g2.t{margin-top:0}.pp-app .g31{display:grid;grid-template-columns:1fr 380px;gap:20px}.pp-app .side{display:grid;gap:20px;align-content:start}' +
    '.pp-app .tile{position:relative;display:block;width:100%;padding:20px 24px!important;border-radius:18px;background:#fff!important;transition:box-shadow .2s,transform .2s}.pp-app button.tile:hover,.pp-app .area:hover,.pp-app .ms:hover,.pp-app .mod:hover,.pp-app .tpl:hover{box-shadow:inset 0 0 0 2px #ff5f00,0 12px 30px rgba(40,20,5,.12)}.pp-app .tile strong{display:block;font-size:42px;font-weight:600;letter-spacing:-.04em;line-height:1.25}.pp-app .tile>span{font-size:16px;color:#655e58}.pp-app .tile em{position:absolute;right:20px;bottom:20px;font-style:normal;font-size:16px;font-weight:600;color:#b83a00}.pp-app .hot{background:#ff5f00!important;color:#141413}.pp-app .hot small,.pp-app .hot>span{color:#141413}.pp-app .dark{background:#141413!important;color:#fff}.pp-app .dark small{color:#f79e1b;margin-bottom:8px}.pp-app .dark p{font-size:23px;line-height:1.4;font-weight:500}.pp-app .n{font-variant-numeric:tabular-nums}' +
    '.pp-app .pan{display:block;padding:24px 28px!important;border-radius:18px;background:#fff!important}.pp-app .row{padding:7px 0;font-size:17px}.pp-app .row b{float:right;font-weight:600}.pp-app .bar{display:block;height:12px;margin-top:7px;border-radius:0 6px 6px 0;background:#f3ece6}.pp-app .bar u{display:block;height:100%;border-radius:0 6px 6px 0;background:#ff5f00;transform-origin:0 0;animation:pp-grow .8s cubic-bezier(.2,.7,.2,1) both}.pp-app .dim .bar u{background:#f9b877}@keyframes pp-grow{from{transform:scaleX(0)}}.pp-app .big .row{padding:15px 0;font-size:21px}.pp-app .big .bar{height:22px}' +
    '.pp-app .stack{display:flex;gap:3px;height:30px}.pp-app .stack u{background:#ff5f00;border-radius:4px 0 0 4px}.pp-app .stack u+u{background:#f9b877;border-radius:0 4px 4px 0}.pp-app .lg{display:flex;gap:32px;margin-top:12px!important;font-size:17px}.pp-app .lg i{display:inline-block;width:13px;height:13px;margin-right:8px;border-radius:3px;background:#ff5f00}.pp-app .lg span+span i{background:#f9b877}.pp-app .lg b{margin-left:8px;font-weight:600}' +
    '.pp-app .areas{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}.pp-app .area{display:flex;flex-direction:column;min-height:340px;padding:24px!important;border-radius:18px;background:#fff!important}.pp-app .area b{font-size:22px;font-weight:600;line-height:1.25}.pp-app .area>span{margin-top:8px;color:#655e58;font-size:17px}.pp-app .area .bar{width:100%;margin-top:auto}.pp-app .area strong{margin-top:14px;font-size:32px;font-weight:600;letter-spacing:-.03em}.pp-app .area:not(.max) .bar u{background:#f9b877}' +
    '.pp-app .mh{display:flex;justify-content:space-between;margin-bottom:14px}.pp-app .mh b{font-size:21px;font-weight:600}.pp-app .mh strong{font-size:26px;font-weight:600;text-align:right;letter-spacing:-.02em}.pp-app .mh small{letter-spacing:0}.pp-app .ms em{display:block;margin-top:14px;font-style:normal;font-weight:600;color:#b83a00}.pp-app .ch{display:block;max-width:100%;height:auto;font:400 16px Inter,sans-serif}.pp-app .ch text{fill:#655e58}.pp-app .ch .v{font-size:26px;font-weight:600;fill:#1c1a18}' +
    '.pp-app .ln{stroke-dasharray:1;animation:pp-draw 1.3s ease-out both}@keyframes pp-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.pp-app .fill,.pp-app .dot,.pp-app .lb,.pp-app .bm{animation:pp-in .5s .8s both}.pp-app .bm{animation-delay:.2s}@keyframes pp-in{from{opacity:0}}' +
    '.pp-app .go,.pp-app .ghost{display:inline-block;padding:16px 28px!important;border-radius:99px;background:#141413!important;color:#fff!important;font-weight:600!important;text-align:center!important}.pp-app .go:hover{background:#3a3532!important}.pp-app .go[disabled]{opacity:.35;cursor:default}.pp-app .ghost{background:none!important;color:#1c1a18!important;box-shadow:inset 0 0 0 1.5px #a39a92}' +
    '.pp-app .login{display:grid;grid-template-columns:1fr 1fr;height:100%}.pp-app .art{display:flex;align-items:flex-end;gap:18px;padding:0 70px;background:#141413}.pp-app .art u{flex:1;border-radius:14px 14px 0 0;background:#ff5f00;transform-origin:50% 100%;animation:pp-up 1s cubic-bezier(.2,.7,.2,1) both}.pp-app .art u:nth-child(-n+2){background:#eb001b}.pp-app .art u:nth-child(n+5){background:#f79e1b}.pp-app .art u:nth-child(even){animation-delay:.12s}@keyframes pp-up{from{transform:scaleY(0)}}.pp-app .form{display:flex;flex-direction:column;justify-content:center;gap:14px;padding:0 110px;background:#fff}.pp-app .form h3{font-size:44px;margin-bottom:22px}.pp-app .k{font-weight:600;color:#b83a00!important}.pp-app .lab{font-size:16px;font-weight:600}.pp-app .inp{height:62px;padding:17px 20px;border-radius:14px;border:2px solid #a39a92;font-size:20px;background:#fff;white-space:nowrap;overflow:hidden}.pp-app .typing{border-color:#ff5f00}.pp-app .typing s{display:inline-block;width:2px;height:22px;margin-left:2px;vertical-align:-4px;background:#1c1a18}' +
    '.pp-app .hi{margin:20px 0 34px}.pp-app .hi h3{font-size:44px}.pp-app .hi p{margin-top:6px;color:#655e58;font-size:20px}.pp-app .mods{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.pp-app .mod{display:flex;flex-direction:column;justify-content:flex-start;min-height:214px;padding:26px 28px!important;border-radius:20px;background:#fff!important}.pp-app .mod svg{color:#eb001b;margin-bottom:26px;display:block}.pp-app .mod b{display:block;font-size:24px;font-weight:600;letter-spacing:-.02em}.pp-app .mod span{color:#655e58}.pp-app .quick{display:flex;gap:28px;margin-top:32px!important}.pp-app .quick b{font-weight:600}.pp-app .quick span{color:#655e58}' +
    '.pp-app .col{min-height:560px}.pp-app .off{opacity:.55}.pp-app .hint{padding-top:150px;text-align:center;color:#55504b!important}.pp-app .pick{display:block;width:100%;padding:14px 16px!important;border-radius:12px;font-size:19px!important}.pp-app .pick b{float:right;font-weight:600}.pp-app .pick:hover,.pp-app .pick.on{background:#ffe9d9!important}.pp-app .pick:hover .bar,.pp-app .pick.on .bar{background:#fff}' +
    '.pp-app table{width:100%;border-collapse:collapse;font-size:20px}.pp-app th,.pp-app td{padding:22px 12px 22px 0;text-align:left;border-bottom:1px solid #e5dfd9;font-weight:400}.pp-app thead th{padding-block:8px 14px;font-size:16px;color:#655e58}.pp-app tbody th,.pp-app td b{font-weight:600}.pp-app tr:last-child>*{border-bottom:0}.pp-app .pg{width:300px}.pp-app .pg span{font-size:16px}.pp-app .pl span{display:inline-block;margin-right:8px;padding:6px 14px;border-radius:99px;background:#ffe9d9;font-size:17px}' +
    '.pp-app .tpl{padding:22px!important;border-radius:18px;background:#fff!important}.pp-app .tpl.on{box-shadow:inset 0 0 0 4px #ff5f00}.pp-app .tpl b{display:block;margin-top:18px;font-size:22px;font-weight:600}.pp-app .tpl span{color:#655e58}.pp-app .s{display:flex;align-items:flex-end;gap:14px;height:230px;padding:26px;border-radius:12px;background:#f6f3f0}.pp-app .s u{flex:1;height:40%;border-radius:6px 6px 0 0;background:#f9b877}.pp-app .s u:nth-child(2){height:66%;background:#ff5f00}.pp-app .s u:nth-child(3){height:92%;background:#eb001b}.pp-app .s1 u:nth-child(1){flex:2.4;height:100%;background:#ff5f00;border-radius:8px}.pp-app .s1 u:nth-child(2){height:100%;background:#fff;border-radius:8px}.pp-app .s1 u:nth-child(3){display:none}.pp-app .s2{flex-direction:column;align-items:stretch}.pp-app .s2 u,.pp-app .s2 u:nth-child(n){flex:1;height:auto;border-radius:0 6px 6px 0}.pp-app .s2 u:nth-child(1){width:88%;background:#ff5f00}.pp-app .s2 u:nth-child(2){width:62%;background:#f9b877}.pp-app .s2 u:nth-child(3){width:38%;background:#141413}' +
    '.pp-app .mk{display:grid;grid-template-columns:1fr auto;gap:20px;align-items:end;margin-top:28px;padding:26px 28px;border-radius:18px;background:#fff}.pp-app .mk .lab{margin-bottom:8px}' +
    '.pp-app .slides{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.pp-app .slides>div{animation:pp-pop .5s both}.pp-app .slides>div:nth-child(2){animation-delay:.45s}.pp-app .slides>div:nth-child(3){animation-delay:.9s}.pp-app .slides>div:nth-child(4){animation-delay:1.35s}@keyframes pp-pop{from{opacity:0;transform:translateY(30px) scale(.94)}}.pp-app .slides i{display:flex;flex-direction:column;justify-content:center;height:230px;padding:22px;border-radius:14px;background:#fff;font-style:normal;box-shadow:0 10px 30px rgba(40,20,5,.1)}.pp-app .slides div:first-child i{background:#141413;color:#fff}.pp-app .slides div:first-child small{color:#f79e1b;margin-top:10px}.pp-app .slides b{font-size:26px;font-weight:600;line-height:1.2}.pp-app .slides strong{font-size:46px;font-weight:600;letter-spacing:-.04em}.pp-app .slides .sb{flex-direction:row;align-items:flex-end;gap:10px}.pp-app .sb u{flex:1;border-radius:5px 5px 0 0;background:#f9b877}.pp-app .sb .x{background:#ff5f00}.pp-app .slides div>span{display:block;margin-top:12px}' +
    '.pp-app .load{position:relative;margin-top:44px;padding:28px;border-radius:18px;background:#fff;min-height:112px}.pp-app .load i{display:block;height:12px;margin-top:12px;border-radius:6px;background:#f3ece6;overflow:hidden}.pp-app .load u{display:block;height:100%;background:linear-gradient(90deg,#eb001b,#ff5f00,#f79e1b);transform-origin:0 0;animation:pp-grow 2s both}.pp-app .load .ok{position:absolute;inset:0;display:flex;justify-content:space-between;align-items:center;padding:0 28px;border-radius:18px;background:#fff;animation:pp-in .3s 2.1s both}.pp-app .ok b{font-size:24px;font-weight:600}' +
    '.pp-cam .scr{position:absolute;inset:0;animation:pp-in .35s}.pp-show .pp-app button:not([disabled]),.pp-flash .pp-app button:not([disabled]){outline:4px solid #eb001b;outline-offset:2px}' +
    '.pp-cur{position:absolute;z-index:9;left:0;top:0;width:46px;height:46px;margin:-4px 0 0 -8px;pointer-events:none;transition:transform .9s cubic-bezier(.45,.05,.2,1);filter:drop-shadow(0 4px 8px rgba(0,0,0,.4))}.pp-ring{position:absolute;z-index:8;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;border:6px solid #eb001b;pointer-events:none;animation:pp-ring .55s ease-out forwards}@keyframes pp-ring{from{transform:scale(.2)}to{transform:scale(1.3);opacity:0}}' +
    '.pp-say{min-height:84px;padding:18px 2px 0}.pp-say b{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em;line-height:1.3}.pp-say span{color:#55504b}.pp-ctl,.pp-ch{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.pp-ch{margin-top:14px}.pp-ctl{margin-top:16px}.pp-btn{display:inline-flex;align-items:center;min-height:44px;padding:8px 18px;border:0;border-radius:99px;background:none;box-shadow:inset 0 0 0 1px #a39a92;color:inherit;font:600 15px/1.3 Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}.pp-btn:hover{background:#ffe9d9;color:#1c1a18}.pp-btn.main{background:#ff5f00;color:#141413;box-shadow:none}.pp-btn.main:hover{background:#f79e1b}.pp-btn[aria-pressed=true]{background:#1c1a18;color:#fff}.pp-ch button{min-height:36px;padding:6px 13px;border:0;border-radius:99px;background:#f3eeea;color:#55504b;font:500 14px/1.3 Inter,system-ui,sans-serif;cursor:pointer}.pp-ch button:hover{color:#1c1a18}.pp-ch button[aria-current]{background:#1c1a18;color:#fff}.pp-btn:focus-visible,.pp-ch button:focus-visible{outline:3px solid #ff5f00;outline-offset:2px}' +
    '.pp.night{color:#f3eeea}.pp.night .pp-say span{color:#cfc7bf}.pp.night .pp-ch button{background:#2b2826;color:#d8d0c8}.pp.night .pp-ch button:hover{color:#fff}.pp.night .pp-ch button[aria-current]{background:#f79e1b;color:#141413}.pp.night .pp-btn[aria-pressed=true]{background:#fff;color:#141413}' +
    '@media(max-width:640px){.pp-say{min-height:112px}}@media(prefers-reduced-motion:reduce){.pp *{animation:none!important;transition:none!important}}';

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function start(root) {
    var night = root.hasAttribute('data-night'), full = root.getAttribute('data-full'), mode = 'free', step = 0, run = 0, seen = false, last = '', nums = {}, scale = 1, foc = null, zoom = 1;
    root.className = 'pp' + (night ? ' night' : '');
    var win = el('div', 'pp-win'), top = el('div', 'pp-bar'), prog = el('div', 'pp-prog'), pbar = el('u'), stage = el('div', 'pp-stage'), world = el('div', 'pp-world'), cam = el('div', 'pp-cam'), app = el('div', 'pp-app'), arrow = el('div', 'pp-cur');
    top.setAttribute('aria-hidden', 'true'); top.append(el('i'), el('i'), el('i'), el('span', '', 'Card usage and spend analytics')); prog.append(pbar); prog.setAttribute('aria-hidden', 'true'); app.tabIndex = -1;
    stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', 'Clickable prototype of the analytics platform, with sample figures');
    arrow.innerHTML = '<svg viewBox="0 0 24 24" width="46" height="46" aria-hidden="true"><path d="M4 2l15 11.2-6.9.9 3.9 7-2.9 1.6-3.9-7.1L4 20.4z" fill="#fff" stroke="#141413" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    cam.append(app, arrow); world.append(cam); stage.append(world); win.append(top, prog, stage);
    var say = el('div', 'pp-say'), sayT = el('b'), sayD = el('span'); say.append(sayT, sayD);
    var ch = el('div', 'pp-ch'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Jump to a part of the tour');
    CH.forEach(function (c, i) { ch.append(btn('', c[0], function () { play(T.findIndex(function (t) { return t.c === i; }), true); })); });
    var playB = btn('pp-btn main', 'Play the tour', function () { mode === 'tour' ? free() : play(step, true); });
    var showB = btn('pp-btn', 'Show click areas', function () { if (mode === 'tour') free(); showB.setAttribute('aria-pressed', root.classList.toggle('pp-show')); }); showB.setAttribute('aria-pressed', 'false');
    var ctl = el('div', 'pp-ctl'); ctl.append(playB, btn('pp-btn', 'Start over', function () { free(); step = 0; reset(); draw(); info(); sync(); }), showB);
    if (full) { var a = el('a', 'pp-btn', 'Open full size'); a.href = full; ctl.append(a); }
    root.append(win, say, ch, ctl);

    function words(t, d) { sayT.textContent = t; sayD.textContent = d; }
    function info(more) { words(INFO[st.s][0], INFO[st.s][1] + (more || '')); }
    function find(id) { return id && app.querySelector('[data-id="' + id + '"]'); }
    function box(n) { var r = n.getBoundingClientRect(), c = cam.getBoundingClientRect(), k = c.width / W; return { x: (r.left - c.left + r.width / 2) / k, y: (r.top - c.top + r.height / 2) / k }; }
    function fit() {
      var w = stage.clientWidth, narrow = w < 640; if (!w) return;
      var h = Math.min(narrow ? w * .92 : w * H / W, night ? Math.max(260, innerHeight - (narrow ? 440 : 340)) : 9999); stage.style.height = h + 'px';
      if (mode === 'free') {
        scale = narrow ? Math.max(h / H, .55) : w / W; world.style.width = Math.max(w, W * scale) + 'px'; world.style.height = H * scale + 'px'; cam.style.transform = 'scale(' + scale + ')';
      } else {
        world.style.width = world.style.height = '100%'; stage.scrollTo(0, 0); scale = Math.max(zoom * w / W * (narrow ? 1.75 : 1), h / H);
        var f = foc || { x: W / 2, y: H / 2 }, x = Math.min(0, Math.max(w - W * scale, w / 2 - f.x * scale)), y = Math.min(0, Math.max(h - H * scale, h / 2 - f.y * scale)); cam.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
      }
    }
    function count() {
      var old = nums; nums = {};
      app.querySelectorAll('.n').forEach(function (n, i) {
        var to = +n.dataset.v, key = st.s + i, from = key in old ? old[key] : to * .4; nums[key] = to; if (still.matches || from === to) return;
        var t0 = performance.now(); (function tick(t) { if (!n.isConnected) return; var k = Math.min(1, Math.max(0, (t - t0) / 700)); n.textContent = money(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
      });
    }
    // On a phone the sign-in form is on the right, so start there
    function side() { if (st.s === 'login' && mode === 'free') stage.scrollTo({ left: 9999, top: H * scale * .22, behavior: 'instant' }); }
    function draw() {
      var had = app.contains(document.activeElement) ? document.activeElement.dataset.id || '-' : '', same = last === st.s, d = el('div', same ? 'same' : 'scr'); d.style.height = '100%';
      d.innerHTML = S[st.s](); app.replaceChildren(d); if (!same) stage.scrollTo({ left: 0, top: 0, behavior: 'instant' }); last = st.s; side(); count();
      if (had) (same && find(had) || app).focus({ preventScroll: true });
    }
    function act(b) {
      var s = st.s; b.dataset.do.split(';').forEach(function (p) { var i = p.indexOf('='), k = p.slice(0, i), v = p.slice(i + 1); st[k] = typeof FIRST[k] === 'number' ? +v : v; });
      if (!/(^|;)drop=1/.test(b.dataset.do)) st.drop = 0; draw(); if (mode === 'free' && st.s !== s) info();
    }
    function sync() {
      stage.dataset.mode = mode; playB.textContent = mode === 'tour' ? 'Pause the tour' : step ? 'Continue the tour' : 'Play the tour'; arrow.style.display = mode === 'tour' ? '' : 'none'; say.setAttribute('aria-live', mode === 'tour' ? 'off' : 'polite');
      pbar.style.width = (mode === 'tour' ? (step + 1) / T.length * 100 : step / T.length * 100) + '%';
      [].forEach.call(ch.children, function (b, i) { mode === 'tour' && T[step].c === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    }
    function free() { if (mode === 'free') return; run++; mode = 'free'; step = T.findIndex(function (t) { return t.c === T[step].c; }); sync(); fit(); info(' You are in control now.'); }
    async function play(from) {
      var me = ++run, off = function () { return me !== run; }; mode = 'tour'; root.classList.remove('pp-show'); showB.setAttribute('aria-pressed', 'false');
      var c0 = -1;
      for (step = from; step < T.length; step++) {
        var t = T[step]; if (c0 < 0 || t.c === 7 && c0 !== 7) { reset(CH[t.c][1]); draw(); } c0 = t.c;
        sync(); words(CH[t.c][0], t.say); zoom = 1; foc = null;
        var n = find(t.at); if (n) { foc = box(n); zoom = t.z || 1; } fit();
        await wait(900 + t.say.length * 24); if (off()) return;
        if (t.type) {
          var f = find(t.type[0]), sp = f.querySelector('span'); f.classList.add('typing'); sp.textContent = ''; var p = box(f); arrow.style.transform = 'translate(' + (p.x - 120) + 'px,' + (p.y + 10) + 'px)'; await wait(900); if (off()) return;
          for (var i = 1; i <= t.type[1].length; i++) { sp.textContent = st[t.type[0]] = t.type[1].slice(0, i); await wait(48); if (off()) return; }
          f.classList.remove('typing'); await wait(250); if (off()) return;
        }
        if (t.hold) { await wait(t.hold); if (off()) return; }
        var hit = find(t.hit);
        if (hit) {
          var q = box(hit); if (t.at && t.at !== t.hit && (Math.abs(q.x - foc.x) > 330 || Math.abs(q.y - foc.y) > 200)) { foc = { x: (q.x + foc.x) / 2, y: (q.y + foc.y) / 2 }; zoom = Math.min(zoom, 1.15); fit(); }
          arrow.style.transform = 'translate(' + q.x + 'px,' + q.y + 'px)'; await wait(1050); if (off()) return;
          var r = el('div', 'pp-ring'); r.style.left = q.x + 'px'; r.style.top = q.y + 'px'; cam.append(r); setTimeout(function (z) { z.remove(); }, 700, r); await wait(330); if (off()) return; act(hit); await wait(650);
        } else await wait(1100);
        if (off()) return;
      }
      step = 0; mode = 'free'; run++; sync(); fit(); words('That was the tour', 'Now try it yourself. Click anything, or play it again.');
    }
    stage.addEventListener('click', function (e) {
      if (mode === 'tour') free(); var b = e.target.closest('[data-do]'); if (b && !b.disabled) return act(b);
      if (st.drop) { st.drop = 0; draw(); return; } root.classList.add('pp-flash'); setTimeout(function () { root.classList.remove('pp-flash'); }, 700);
    });
    stage.addEventListener('keydown', function (e) { if (e.key === 'Escape' && st.drop) { st.drop = 0; draw(); } });
    new ResizeObserver(fit).observe(root); addEventListener('resize', fit);
    arrow.style.transform = 'translate(900px,640px)'; draw(); sync(); info(); fit(); requestAnimationFrame(side);
    // Plays by itself the first time it is on screen, and pauses when it leaves
    new IntersectionObserver(function (es) { var on = es[es.length - 1].isIntersecting; if (on && !seen && !still.matches) { seen = true; play(0); } else if (!on && mode === 'tour') free(); }, { threshold: .45 }).observe(stage);
  }
  var css = document.createElement('style'); css.textContent = CSS; document.head.append(css);
  document.querySelectorAll('[data-payments-prototype]').forEach(start);
})();
