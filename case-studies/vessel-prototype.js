/* Clickable prototype of the Vessel Management Portal.
   Usage: <div data-vessel-prototype></div> and this script after it. */
(function () {
  var IMG = '../images/prototype/', W = 1440, H = 900;
  var still = matchMedia('(prefers-reduced-motion: reduce)');

  /* Click areas are [x, y, width, height, label, action] on the 1440 x 900 screen.
     An action is a screen name, or a function that returns one. */
  var ship = false;
  var pick = function (one, all) { return function () { return ship ? one : all; }; };
  var NAV = [
    [0, 85, 56, 56, 'Location and navigation', pick('vessel', 'fleet')], [0, 141, 56, 56, 'Crew', pick('crewtime', 'crewfleet')],
    [0, 197, 56, 56, 'Financials', pick('fin12', 'finfleet')], [0, 253, 56, 56, 'KPIs', pick('kpi', 'kpifleet')],
    [0, 309, 56, 56, 'Certificates', pick('cert3', 'cert1')], [0, 365, 56, 56, 'Reports', function () { ship = true; return 'rep1'; }],
    [0, 421, 56, 56, 'Documents', 'docs'], [0, 477, 56, 56, 'Drawings', function () { ship = true; return 'draw1'; }],
    [0, 700, 56, 56, 'Administrator settings', 'users'], [56, 0, 300, 56, 'Choose a ship', 'menu']
  ];
  var ADMIN = [[0, 85, 56, 56, 'User management', 'users'], [0, 141, 56, 56, 'Roles and permissions', 'roles'], [0, 700, 56, 56, 'Back to the portal', pick('vessel', 'fleet')]];
  var FIN = [[80, 312, 112, 52, 'Dashboard', 'fin12'], [192, 312, 124, 52, 'OPEX report', 'fin13'], [432, 312, 181, 52, 'Other reports', 'fin112']];
  var ADD = [1294, 87, 126, 38];

  // name: [title, what to look at, group, click areas]
  var S = {
    login3: ['Sign in', 'Use a company account, or an email and password.', 0, [[583, 621, 270, 48, 'Login', 'twofa'], [583, 313, 270, 48, 'Log in with Office 365', 'org']]],
    twofa: ['Second check', 'Set up once, with an authenticator app.', 0, [[800, 690, 166, 48, 'Continue', 'org']]],
    org: ['Choose your organisation', 'Only people linked to more than one owner see this step.', 0, [[640, 512, 166, 48, 'Continue', 'fleet']]],
    fleet: ['The fleet map', 'Click MS Aurora on the map, or open the ship selector at the top.', NAV, [[630, 305, 126, 40, 'MS Aurora on the map', function () { ship = true; return 'vessel'; }], [1118, 207, 298, 40, 'Fleet KPIs', 'kpifleet'], [92, 828, 48, 48, 'Main contacts', 'contacts']]],
    contacts: ['Main contacts', 'The people behind the fleet are one click away on the map.', NAV, [[92, 828, 48, 48, 'Close main contacts', 'fleet']]],
    vessel: ['One ship selected', 'The panel now shows this ship: KPIs, last port, next port, cargo and speed.', NAV, [[1118, 218, 298, 44, 'Vessel KPIs', 'kpi'], [92, 828, 48, 48, 'Main contacts', 'shipmenu2']]],
    shipmenu2: ['Contacts for this ship', 'The list changes with the ship.', NAV, [[92, 828, 48, 48, 'Close main contacts', 'vessel']]],
    crewfleet: ['Crew', 'Crew belongs to a ship, so choose one first at the top left.', NAV, []],
    crewtime: ['Crew timeline', 'See who leaves, who takes over, and where they overlap. Click the chief officer.', NAV, [[1262, 94, 160, 40, 'Switch to list view', 'crewlist'], [312, 462, 379, 40, 'Sunil Joshi, chief officer', 'panel']]],
    crewlist: ['Crew list', 'The same crew as a table. Open the Master row, or click the chief officer.', NAV, [[1240, 94, 182, 40, 'Switch to timeline view', 'crewtime'], [80, 360, 1338, 47, 'Master: show who takes over', 'crewlist2'], [80, 408, 1338, 47, 'Sunil Joshi, chief officer', 'panel']]],
    crewlist2: ['Crew list, one rank open', 'The planned replacement sits right under the person leaving.', NAV, [[1240, 94, 182, 40, 'Switch to timeline view', 'crewtime'], [80, 360, 1338, 47, 'Master: close', 'crewlist'], [80, 456, 1338, 47, 'Sunil Joshi, chief officer', 'panel']]],
    finfleet: ['Financials', 'Costs belong to a ship, so choose one first at the top left.', NAV, []],
    fin12: ['Cost dashboard', 'Budget, actual and variance first. Open the OPEX report for the detail.', NAV, FIN],
    fin13: ['OPEX report', 'Open Manning or Lubricating Oils to see what is behind the number.', NAV, FIN.concat([[80, 414, 1338, 48, 'Manning: open', 'fin14'], [80, 463, 1338, 48, 'Lubricating oils: open', 'fin15']])],
    fin14: ['Manning, opened up', 'Wages, overtime and travel, without leaving the page.', NAV, FIN.concat([[80, 414, 1338, 46, 'Manning: close', 'fin13'], [80, 802, 1338, 46, 'Lubricating oils: open', 'fin15']])],
    fin15: ['Lubricating oils, opened up', 'One category open at a time keeps the table short.', NAV, FIN.concat([[80, 414, 1338, 46, 'Manning: open', 'fin14'], [80, 463, 1338, 46, 'Lubricating oils: close', 'fin13']])],
    fin112: ['Other cost reports', 'Monthly folders. Open 2021-05 May.', NAV, FIN.concat([[80, 414, 1338, 50, '2021-05 May folder', 'fin113']])],
    fin113: ['Inside a month', 'The files behind the report, ready to download.', NAV, FIN.concat([[80, 66, 330, 28, 'Back to other reports', 'fin112']])],
    kpi: ['Ship KPIs', 'Each number is shown against the fleet average or last period. Scroll for more.', NAV, []],
    kpifleet: ['Fleet KPIs', 'The same page for the whole fleet. Scroll for more.', NAV, []],
    cert1: ['My certificates', 'Empty until you star something. Choose a ship to see its certificates.', NAV, [[220, 148, 136, 52, 'All certificates', 'cert2']]],
    cert2: ['All certificates', 'Choose a ship first, at the top left.', NAV, [[80, 148, 136, 52, 'My certificates', 'cert1']]],
    cert3: ['All certificates', 'Click a star to keep a certificate close.', NAV, [[90, 540, 44, 44, 'Star the annual inspection certificate', 'cert4']]],
    cert4: ['Starred', 'Now open My Certificates.', NAV, [[80, 148, 136, 52, 'My certificates', 'cert5']]],
    cert5: ['My certificates', 'Only the ones you starred.', NAV, [[220, 148, 136, 52, 'All certificates', 'cert4']]],
    rep1: ['External inspections', 'Try the tabs, or click the search box.', NAV, [[248, 148, 164, 52, 'Internal inspections', 'rep2'], [732, 148, 124, 52, 'Other reports', 'rep6'], [1124, 90, 292, 44, 'Search', 'rep3']]],
    rep2: ['Internal inspections', 'The same table for the manager\u2019s own checks.', NAV, [[80, 148, 166, 52, 'External inspections', 'rep1'], [732, 148, 124, 52, 'Other reports', 'rep6']]],
    rep3: ['Search', 'Matches are highlighted as you type.', NAV, [[1124, 90, 292, 44, 'Clear search', 'rep1'], [248, 148, 164, 52, 'Internal inspections', 'rep2']]],
    rep6: ['Other reports', 'Folders and files the manager shares.', NAV, [[80, 148, 166, 52, 'External inspections', 'rep1'], [248, 148, 164, 52, 'Internal inspections', 'rep2']]],
    docs: ['Documents', 'Open the first folder.', NAV, [[80, 250, 1338, 50, 'Minutes of meeting folder', 'docs2']]],
    docs2: ['Minutes of meetings', 'Use the path above the title to go back.', NAV, [[80, 66, 130, 28, 'Back to documents', 'docs']]],
    draw1: ['Shipyard drawings', 'Open Hull Part.', NAV, [[80, 374, 1338, 58, 'Hull part folder', 'draw2']]],
    draw2: ['Hull part', 'Use the path above the title to go back.', NAV, [[80, 66, 190, 28, 'Back to shipyard drawings', 'draw1']]],
    users: ['User management', 'One row per person. Click Rosa\u2019s ships, or the dots to edit.', ADMIN, [ADD.concat('Add user', 'adduser'), [900, 580, 134, 38, 'Rosa\u2019s ships', 'ships'], [1290, 580, 38, 38, 'Edit Rosa', 'addsel2']]],
    ships: ['Assigned ships', 'Check what someone can see before changing it.', 0, [[904, 352, 44, 44, 'Close', 'users']]],
    adduser: ['Add a user', 'Role and ships are set in the same form.', 0, [[846, 684, 80, 44, 'Cancel', 'users'], [984, 684, 70, 44, 'Save', 'users']]],
    addsel2: ['Edit a user', 'Open the Vessels field.', 0, [[727, 336, 318, 44, 'Vessels', 'addsel'], [844, 720, 80, 44, 'Cancel', 'users'], [982, 720, 70, 44, 'Save', 'users']]],
    addsel: ['Choose the ships', 'Tick ships one by one, or take them all.', 0, [[727, 336, 318, 40, 'Close the ship list', 'addsel2'], [844, 720, 80, 44, 'Cancel', 'users'], [982, 720, 70, 44, 'Save', 'users']]],
    roles: ['Roles and permissions', 'Each role can read, read and write, or is denied. Add a role.', ADMIN, [ADD.concat('Add role', 'roleadd')]],
    roleadd: ['A new role starts with nothing', 'Every area is denied until someone decides. Click the table to set it.', ADMIN, [[430, 208, 985, 498, 'Set the permissions', 'roleok']]],
    roleok: ['Permissions set', 'Update is available now that something has changed.', ADMIN, [[1328, 750, 92, 44, 'Update', 'roleok2'], [1200, 750, 96, 44, 'Cancel', 'notsaved']]],
    roleok2: ['Saved', 'A clear answer that it worked.', 0, [[698, 516, 60, 44, 'OK', 'roles']]],
    notsaved: ['Nothing by accident', 'Leaving with unsaved work asks first.', 0, [[600, 488, 80, 44, 'Cancel', 'roleok'], [706, 488, 146, 44, 'Yes, continue', 'roles']]]
  };
  // After choosing a ship, stay in the same area
  var WITH = { fleet: 'vessel', contacts: 'vessel', crewfleet: 'crewtime', finfleet: 'fin12', kpifleet: 'kpi', cert1: 'cert3', cert2: 'cert3' };
  var WITHOUT = { vessel: 'fleet', shipmenu2: 'fleet', crewtime: 'crewfleet', crewlist: 'crewfleet', crewlist2: 'crewfleet', kpi: 'kpifleet', cert3: 'cert1', cert4: 'cert1', cert5: 'cert1' };
  ['fin12', 'fin13', 'fin14', 'fin15', 'fin112', 'fin113'].forEach(function (k) { WITHOUT[k] = 'finfleet'; });

  /* Guided tour: [chapter, screen, layer, point to click, words, zoom, focus x, focus y] */
  var CH = ['Sign in', 'Pick a ship', 'Crew', 'Costs', 'Certificates', 'People', 'Roles'];
  var T = [
    [0, 'login3', '', [718, 645], 'An owner signs in with a company account or an email.', 1.5, 718, 480],
    [0, 'twofa', '', [883, 714], 'The first time, they set up a second check.', 1.4, 720, 510],
    [0, 'org', '', [723, 536], 'Someone linked to two owners picks one, so the data never mixes.', 1.5, 720, 430],
    [1, 'fleet', '', [250, 28], 'The map shows every ship. To look at one, open the ship selector.', 1, 720, 450],
    [1, 'fleet', 'menu', [200, 83], 'Choose MS Aurora.', 1.6, 300, 260],
    [1, 'vessel', '', null, 'The side panel follows the ship: KPIs, last port, next port, cargo.', 1.7, 1200, 400],
    [1, 'vessel', '', [28, 169], 'Every area now opens for this ship. Next, the crew.', 1, 720, 450],
    [2, 'crewtime', '', [560, 482], 'Each bar is one person. Overlaps are handovers, and gaps stand out.', 1.35, 600, 560],
    [2, 'crewtime', 'panel', [820, 700], 'Click a person for their contract details.', 1.4, 1150, 400],
    [2, 'crewtime', '', [28, 225], 'On to the costs.', 1, 720, 450],
    [3, 'fin12', '', [254, 338], 'Budget, actual and variance come first.', 1.45, 560, 280],
    [3, 'fin13', '', [130, 438], 'This month is over budget. Open any category to see what is in it.', 1.45, 560, 420],
    [3, 'fin14', '', null, 'Wages, overtime and travel, on the same page.', 1.3, 700, 620],
    [3, 'fin14', '', [28, 337], 'Now the certificates.', 1, 720, 450],
    [4, 'cert3', '', [111, 562], 'Star the ones you check most.', 1.5, 480, 500],
    [4, 'cert4', '', [150, 174], 'They wait for you in My Certificates.', 1.4, 500, 300],
    [4, 'cert5', '', [28, 728], 'The manager\u2019s team has its own side: people and roles.', 1, 720, 450],
    [5, 'users', '', [1309, 599], 'One row per person: company, role and ships.', 1, 720, 450],
    [5, 'addsel2', '', [1030, 358], 'Edit Rosa and open the ship list.', 1.5, 720, 400],
    [5, 'addsel', '', [1017, 740], 'Tick the ships Rosa may see, then save.', 1.5, 800, 520],
    [5, 'users', '', [28, 169], 'Done. Last stop, the roles.', 1, 720, 450],
    [6, 'roles', '', [1357, 106], 'A role says what someone can do. Add one.', 1, 720, 450],
    [6, 'roleadd', '', [950, 238], 'A new role starts with everything denied.', 1.3, 900, 450],
    [6, 'roleok', '', [1374, 773], 'Decide what it may read or change, then update.', 1.3, 950, 520],
    [6, 'roleok2', '', [727, 539], 'Saved. Everyone in this role follows.', 1.5, 720, 450]
  ];

  var CSS = '.vp{--n:#003865;font:400 16px/1.5 Inter,system-ui,sans-serif;color:#0d1a2b}.vp *{box-sizing:border-box}' +
    '.vp-win{border-radius:14px;overflow:hidden;background:#0d1a2b;box-shadow:0 24px 70px rgba(7,12,26,.28)}.vp-bar{display:flex;align-items:center;gap:7px;height:34px;padding:0 14px;color:#b9c0d4;font-size:13px}.vp-bar i{width:10px;height:10px;border-radius:50%;background:#46536f}.vp-bar span{margin:0 auto;padding-right:44px}' +
    '.vp-stage{position:relative;overflow:hidden;background:#14456f;-webkit-tap-highlight-color:transparent}.vp-stage[data-mode=free]{overflow:auto;overscroll-behavior:auto}.vp-world{position:relative;overflow:hidden}.vp-cam{position:absolute;left:0;top:0;width:1440px;transform-origin:0 0}' +
    '.vp-stage[data-mode=tour] .vp-cam{transition:transform 1.1s cubic-bezier(.45,.05,.2,1)}.vp-cam img{position:absolute;left:0;top:0;display:block;width:1440px;max-width:none;height:auto;margin:0;border-radius:0;-webkit-user-select:none;user-select:none}.vp-cam .in{animation:vp-in .32s ease}@keyframes vp-in{from{opacity:0}}' +
    '.vp-layer{position:absolute;inset:0}.vp-cam .vp-layer img{box-shadow:0 14px 50px rgba(7,12,26,.35)}.vp-menu img{left:56px;top:56px;width:300px;animation:vp-drop .28s ease}.vp-panel img{left:1061px;top:56px;width:379px;animation:vp-side .34s cubic-bezier(.2,.8,.2,1)}@keyframes vp-drop{from{opacity:0;transform:translateY(-16px)}}@keyframes vp-side{from{transform:translateX(120%)}}' +
    '.vp-hot{position:absolute;padding:0;border:0;border-radius:8px;background:transparent;cursor:pointer}.vp-hot:hover{background:rgba(0,176,185,.16)}.vp-hot:focus-visible{outline:4px solid #ff9d2e;outline-offset:2px}.vp-shut{cursor:default;border-radius:0}.vp-shut:hover{background:none}.vp-show .vp-hot:not(.vp-shut),.vp-flash .vp-hot:not(.vp-shut){background:rgba(0,176,185,.2);box-shadow:inset 0 0 0 3px #00b0b9}' +
    '.vp-cur{position:absolute;left:0;top:0;width:44px;height:44px;margin:-4px 0 0 -8px;pointer-events:none;transition:transform .9s cubic-bezier(.45,.05,.2,1);filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}.vp-ring{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;border:5px solid #ff9d2e;pointer-events:none;animation:vp-ring .55s ease-out forwards}@keyframes vp-ring{from{transform:scale(.2);opacity:1}to{transform:scale(1.25);opacity:0}}' +
    '.vp-say{min-height:78px;padding:18px 2px 0}.vp-say b{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em;line-height:1.3}.vp-say span{color:#4c5a6b}.vp-ctl,.vp-ch{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.vp-ch{margin-top:14px}.vp-ctl{margin-top:16px}' +
    '.vp-btn{display:inline-flex;align-items:center;min-height:44px;padding:8px 18px;border:0;border-radius:99px;background:none;box-shadow:inset 0 0 0 1px #aab6c3;color:inherit;font:600 15px/1.3 Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}.vp-btn:hover{background:#e3e9f0;color:#0d1a2b}.vp-btn.main{background:var(--n);color:#fff;box-shadow:none}.vp-btn.main:hover{background:#00508f}.vp-btn[aria-pressed=true]{background:#d6eff0;box-shadow:inset 0 0 0 1px #007d80;color:#0d1a2b}' +
    '.vp-ch button{min-height:36px;padding:6px 13px;border:0;border-radius:99px;background:#eef2f5;color:#4c5a6b;font:500 14px/1.3 Inter,system-ui,sans-serif;cursor:pointer}.vp-ch button:hover{color:#0d1a2b}.vp-ch button[aria-current]{background:#0d1a2b;color:#fff}.vp-btn:focus-visible,.vp-ch button:focus-visible{outline:3px solid #12a5a8;outline-offset:2px}' +
    '.vp.night{color:#e9e9ed}.vp.night .vp-say span{color:#b9c0d4}.vp.night .vp-btn.main{background:#fff;color:#0d1a2b}.vp.night .vp-ch button{background:#1a2440;color:#c5cce0}.vp.night .vp-ch button:hover{color:#fff}.vp.night .vp-ch button[aria-current]{background:#8fd6e6;color:#0d1a2b}' +
    '@media(prefers-reduced-motion:reduce){.vp *{animation:none!important;transition:none!important}}';

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }

  function start(root) {
    var night = root.hasAttribute('data-night'), big = root.getAttribute('data-full');
    var cur = null, layer = '', mode = 'free', step = 0, run = 0, cam = [1, 720, 450], scale = 1, seen = false;
    root.className = 'vp' + (night ? ' night' : '');
    var win = el('div', 'vp-win'), bar = el('div', 'vp-bar'), stage = el('div', 'vp-stage'), world = el('div', 'vp-world'), camEl = el('div', 'vp-cam');
    var shots = el('div'), over = el('div'), hots = el('div');
    bar.setAttribute('aria-hidden', 'true'); bar.append(el('i'), el('i'), el('i'), el('span', '', 'Vessel Management Portal'));
    stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', 'Clickable prototype of the portal');
    var arrow = el('div', 'vp-cur'); arrow.innerHTML = '<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><path d="M4 2l15 11.2-6.9.9 3.9 7-2.9 1.6-3.9-7.1L4 20.4z" fill="#fff" stroke="#0d1a2b" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    camEl.append(shots, over, hots, arrow); world.append(camEl); stage.append(world); win.append(bar, stage);
    var say = el('div', 'vp-say'), sayT = el('b'), sayD = el('span'); say.append(sayT, sayD);
    var ch = el('div', 'vp-ch'); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', 'Jump to a part of the tour');
    CH.forEach(function (name, i) { ch.append(btn('', name, function () { play(T.findIndex(function (t) { return t[0] === i; })); })); });
    var ctl = el('div', 'vp-ctl');
    var playB = btn('vp-btn main', 'Play the tour', function () { mode === 'tour' ? free() : play(step); });
    var showB = btn('vp-btn', 'Show click areas', function () { var on = root.classList.toggle('vp-show'); showB.setAttribute('aria-pressed', on); if (mode === 'tour') free(); }); showB.setAttribute('aria-pressed', 'false');
    ctl.append(playB, btn('vp-btn', 'Start over', function () { ship = false; free(); go('login3'); }), showB);
    if (big) { var a = el('a', 'vp-btn', 'Open full size'); a.href = big; ctl.append(a); }
    root.append(win, say, ch, ctl);

    function height() { return S[cur] && /^kpi/.test(cur) ? 1380 : H; }
    function fit() {
      var w = stage.clientWidth, narrow = w < 640; if (!w) return;
      var room = night ? Math.max(260, innerHeight - (narrow ? 420 : 330)) : 9999;
      var h = Math.min(narrow ? w * .86 : w * H / W, room); stage.style.height = h + 'px';
      if (mode === 'free') {
        scale = narrow ? Math.max(h / H, .62) : w / W; world.style.width = Math.max(w, W * scale) + 'px'; world.style.height = height() * scale + 'px';
        camEl.style.transform = 'translate(0,0) scale(' + scale + ')';
      } else {
        world.style.width = '100%'; world.style.height = '100%'; stage.scrollTo(0, 0);
        scale = Math.max(cam[0] * w / W * (narrow ? 1.5 : 1), h / H, w / W);
        var x = Math.min(0, Math.max(w - W * scale, w / 2 - cam[1] * scale)), y = Math.min(0, Math.max(h - height() * scale, h / 2 - cam[2] * scale));
        camEl.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
      }
    }
    function img(name, alt) { var i = new Image(); i.src = IMG + name + '.webp'; i.alt = alt || ''; i.draggable = false; return i; }
    function words(t, d) { sayT.textContent = t; sayD.textContent = d; }
    function hot(b, fn, cls) { var n = btn('vp-hot' + (cls ? ' ' + cls : ''), '', function (e) { e.stopPropagation(); free(); fn(); }); n.setAttribute('aria-label', b[4]); n.style.cssText = 'left:' + b[0] + 'px;top:' + b[1] + 'px;width:' + b[2] + 'px;height:' + b[3] + 'px'; hots.append(n); return n; }
    function areas() {
      var had = hots.contains(document.activeElement); hots.replaceChildren();
      if (layer) {
        hot([0, 0, W, height(), layer === 'menu' ? 'Close the ship list' : 'Close details'], function () { open(''); }, 'vp-shut');
        if (layer === 'menu') hot([56, 56, 300, 54, ship ? 'MS Aurora, selected. Click to go back to the fleet' : 'MS Aurora'], function () { ship = !ship; go((ship ? WITH : WITHOUT)[cur] || cur); });
      } else (S[cur][2] || []).concat(S[cur][3]).forEach(function (b) {
        var to = b[5]; if (to === cur) return;
        hot(b, function () { var t = typeof to === 'function' ? to() : to; if (t === 'menu' || t === 'panel') open(t); else go(t); });
      });
      if (had) { var f = hots.querySelector('.vp-hot:not(.vp-shut)') || hots.firstChild; if (f) f.focus({ preventScroll: true }); }
    }
    function open(name) {
      layer = name; over.replaceChildren();
      if (name) { var l = el('div', 'vp-layer vp-' + name); l.append(img(name === 'panel' ? 'crewpanel' : ship ? 'menu-on' : 'menu', name === 'panel' ? 'Details panel for the chief officer' : 'List of ships')); over.append(l); }
      areas();
      if (mode === 'free') name === 'menu' ? words('Choose a ship', 'MS Aurora is the ship drawn in full. The other rows are for show.') : name === 'panel' ? words('Crew details', 'Click anywhere outside the panel to close it.') : words(S[cur][0], S[cur][1]);
      if (name && mode === 'free') { var sc = name === 'menu' ? 0 : W * scale; stage.scrollTo({ left: sc, top: 0, behavior: 'instant' }); }
    }
    function go(name) {
      if (name !== cur) {
        cur = name; var i = img(name, S[name][0]), old = [].slice.call(shots.children); i.className = 'in'; shots.append(i);
        old.forEach(function (o) { o.alt = ''; }); setTimeout(function () { old.forEach(function (o) { o.remove(); }); }, 900);
        stage.scrollTo({ left: 0, top: 0, behavior: 'instant' });
      }
      if (/^(crewt|crewl|vessel|fin1|kpi$|cert[345]|rep|draw)/.test(name)) ship = true;
      open(''); fit();
      (S[name][2] ? S[name][3] : S[name][3]).forEach(function (b) { if (typeof b[5] === 'string' && S[b[5]]) img(b[5]); });
    }
    function sync() {
      stage.dataset.mode = mode; playB.textContent = mode === 'tour' ? 'Pause the tour' : step ? 'Continue the tour' : 'Play the tour'; arrow.style.display = mode === 'tour' ? '' : 'none';
      say.setAttribute('aria-live', mode === 'tour' ? 'off' : 'polite');
      [].forEach.call(ch.children, function (b, i) { mode === 'tour' && T[step][0] === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    }
    function free() { if (mode === 'free') return; run++; mode = 'free'; sync(); fit(); if (!layer) words(S[cur][0], S[cur][1] + ' You are in control now.'); }
    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    async function play(from) {
      var me = ++run; mode = 'tour'; root.classList.remove('vp-show'); showB.setAttribute('aria-pressed', 'false');
      for (step = from; step < T.length; step++) {
        var t = T[step]; if (T[step + 1]) img(T[step + 1][1]);
        if (/fleet|login3|twofa|org/.test(t[1])) ship = false;
        if (t[1] !== cur || t[2] !== layer) { if (t[1] !== cur) go(t[1]); if (t[2] !== layer) open(t[2]); }
        cam = [t[5], t[6], t[7]]; sync(); fit(); words(CH[t[0]], t[4]);
        await wait(900 + t[4].length * 26); if (me !== run) return;
        if (t[3]) {
          arrow.style.transform = 'translate(' + t[3][0] + 'px,' + t[3][1] + 'px)'; await wait(1050); if (me !== run) return;
          var r = el('div', 'vp-ring'); r.style.left = t[3][0] + 'px'; r.style.top = t[3][1] + 'px'; camEl.append(r); setTimeout(function (x) { x.remove(); }, 700, r); await wait(380);
        } else await wait(1000);
        if (me !== run) return;
      }
      step = 0; mode = 'free'; run++; sync(); fit(); words('That was the tour', 'Now try it yourself. Click anything in the portal, or play it again.');
    }
    // A click on something that does nothing briefly shows what does
    stage.addEventListener('click', function () { if (mode === 'tour') { free(); return; } root.classList.add('vp-flash'); setTimeout(function () { root.classList.remove('vp-flash'); }, 700); });
    stage.addEventListener('keydown', function (e) { if (e.key === 'Escape' && layer) open(''); });
    new ResizeObserver(fit).observe(root); addEventListener('resize', fit);
    arrow.style.transform = 'translate(900px,560px)';
    go('login3'); sync(); words(S.login3[0], S.login3[1]);
    // Plays by itself the first time it is on screen, and stops when it leaves
    new IntersectionObserver(function (es) {
      var on = es[es.length - 1].isIntersecting;
      if (on && !seen && !still.matches) { seen = true; play(0); } else if (!on && mode === 'tour') free();
    }, { threshold: .45 }).observe(stage);
  }
  var st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  document.querySelectorAll('[data-vessel-prototype]').forEach(start);
})();
