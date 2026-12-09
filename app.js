(function () {
  var setH = function () { document.documentElement.style.setProperty('--app-h', window.innerHeight + 'px'); };
  setH(); window.addEventListener('resize', setH); window.addEventListener('orientationchange', setH);
  var Y = '#FFC83D', T = '#20C9B6', C = '#FF6358';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $ = function (id) { return document.getElementById(id); };

  var episodes = [
    { img: 'garden', label: 'Episode 1', title: '[Pilot episode title]', theme: 'Food & growing' },
    { img: 'basketball', label: 'Episode 2', title: '[Episode title]', theme: 'Youth & sport' },
    { img: 'choir', label: 'Episode 3', title: '[Episode title]', theme: 'Arts & culture' },
    { img: 'volunteers', label: 'Episode 4', title: '[Episode title]', theme: 'Neighbors helping neighbors' }
  ];
  var beats = [
    ['The arrival', 'Introduce the place and the people', Y],
    ['The experience', 'The host sees the work in action', T],
    ['The people', 'Meet who is behind it', C],
    ['The story', 'The issue, the approach, why here', Y],
    ['The impact', 'What is changing, what remains', T],
    ['The takeaway', 'What to understand and how to help', C]
  ];
  var journal = [
    { kind: 'Field notes', title: 'What I saw at [organization]', dek: 'Behind the scenes of episode 1: the moments that did not fit in the edit.', color: C },
    { kind: 'Commentary', title: 'What does change actually look like?', dek: 'Why this platform asks that question every time it visits.', color: Y },
    { kind: 'Interview', title: '[Name], in their own words', dek: 'A longer conversation with someone featured on the show.', color: T },
    { kind: 'Host picks', title: 'Three stories Zhane can’t stop thinking about', dek: 'Work from other people and places worth your time.', color: C }
  ];
  var insights = [
    { kind: 'Research brief', title: 'Why stories travel, and why most don’t', dek: 'What published research says about narrative and audience attention.', color: T },
    { kind: 'Report', title: '[Pilot season report]', dek: 'What we learned from the first episodes, once they are made.', color: Y },
    { kind: 'Field observations', title: '[Topic]', dek: 'Patterns from visits across communities.', color: C }
  ];
  var tiles = [
    { img: 'tree', kind: 'Organizations', name: '[Organization name]' },
    { img: 'barbershop', kind: 'Businesses', name: '[Local business]' },
    { img: 'street', kind: 'Communities', name: '[Neighborhood]' },
    { img: 'grandfather', kind: 'People', name: '[Changemaker]' }
  ];
  var facts = [
    ['Founded', 'FAIR, a youth-led nonprofit', Y],
    ['Day job', 'Founder & host', T],
    ['Cares about', 'Community, education equity, giving', C],
    ['Superpower', 'Connecting people in any room', Y],
    ['Favorite question', 'What does change look like?', T],
    ['Hometown', '[Add hometown]', C]
  ];
  var tabs = [
    ['home', 'Home', 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z'],
    ['watch', 'Watch', 'M4 5h16v14H4zM10 9l5 3-5 3z'],
    ['read', 'Read', 'M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4zM12 5v16'],
    ['explore', 'Explore', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z'],
    ['about', 'About', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6']
  ];
  var chipNames = ['All', 'Organizations', 'People', 'Businesses', 'Communities'];
  var chip = 0;

  function article(a, small) {
    return '<button class="card ' + (small ? 'note' : 'article') + '" data-go="read">' +
      '<span class="kicker" style="color:' + a.color + '">' + esc(a.kind) + '</span>' +
      (small ? '<b>' + esc(a.title) + '</b>' : '<span class="os">' + esc(a.title) + '</span><span class="d">' + esc(a.dek) + '</span>') +
      '</button>';
  }

  $('fieldList').innerHTML = journal.slice(0, 2).map(function (a) { return article(a, true); }).join('');
  $('epList').innerHTML = episodes.map(function (e, i) {
    return '<button class="card ep" data-ep="' + i + '"><img src="img/' + e.img + '.jpg" alt="">' +
      '<span style="display:flex;flex-direction:column;gap:4px;min-width:0"><span class="kicker" style="color:var(--yellow)">' + esc(e.label) + '</span>' +
      '<span class="os">' + esc(e.title) + '</span><span class="th">' + esc(e.theme) + '</span></span></button>';
  }).join('');
  $('beatList').innerHTML = beats.map(function (b, i) {
    return '<div class="beat"><span class="os n" style="color:' + b[2] + '">0' + (i + 1) + '</span><span><b>' + b[0] + '</b><span>' + b[1] + '</span></span></div>';
  }).join('');
  $('facts').innerHTML = facts.map(function (f) {
    return '<div class="fact" style="background:' + f[2] + '"><span class="kicker">' + esc(f[0]) + '</span><span class="os">' + esc(f[1]) + '</span></div>';
  }).join('');
  $('nav').innerHTML = tabs.map(function (t) {
    return '<button data-go="' + t[0] + '" data-tab="' + t[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + t[2] + '"/></svg>' + t[1] + '</button>';
  }).join('');

  function renderRead(i) {
    document.querySelectorAll('[data-read]').forEach(function (b) { b.classList.toggle('on', +b.dataset.read === i); });
    $('readList').innerHTML = (i === 0 ? journal : insights).map(function (a) { return article(a, false); }).join('');
  }
  function renderExplore() {
    var q = $('q').value.trim().toLowerCase();
    $('chips').innerHTML = chipNames.map(function (n, i) { return '<button class="chip' + (i === chip ? ' on' : '') + '" data-chip="' + i + '">' + n + '</button>'; }).join('');
    $('tiles').innerHTML = tiles.filter(function (t) {
      return (chip === 0 || t.kind === chipNames[chip]) && (!q || (t.kind + ' ' + t.name).toLowerCase().indexOf(q) > -1);
    }).map(function (t) {
      return '<div class="tile"><img src="img/' + t.img + '.jpg" alt=""><div><span class="kicker" style="color:var(--teal);font-size:10px">' + esc({Organizations:'Organization',Businesses:'Business',Communities:'Community',People:'People'}[t.kind]) + '</span><b>' + esc(t.name) + '</b></div></div>';
    }).join('');
  }

  function show(name, ep) {
    if (name === 'episode') {
      var e = episodes[ep || 0];
      $('epImg').src = 'img/' + e.img + '.jpg';
      $('epLabel').textContent = e.label + ' · ' + e.theme;
      $('epTitle').textContent = e.title;
    }
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.toggle('on', s.id === name); });
    var active = name === 'episode' ? 'watch' : name;
    document.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === active); });
    $('scroll').scrollTop = 0;
  }
  function route() {
    var h = location.hash.replace('#', '');
    var m = h.match(/^episode-(\d)$/);
    if (m) show('episode', +m[1]); else show(['watch', 'read', 'explore', 'about'].indexOf(h) > -1 ? h : 'home');
  }

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('button'); if (!t) return;
    if (t.dataset.go) location.hash = t.dataset.go === 'home' ? '' : t.dataset.go;
    else if (t.dataset.ep) location.hash = 'episode-' + t.dataset.ep;
    else if (t.dataset.read) renderRead(+t.dataset.read);
    else if (t.dataset.chip) { chip = +t.dataset.chip; renderExplore(); }
  });
  $('q').addEventListener('input', renderExplore);
  window.addEventListener('hashchange', route);
  renderRead(0); renderExplore(); route();
})();
