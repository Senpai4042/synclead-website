'use strict';
(function () {
  var R = [['السعر', 'أهلًا بيك يا أستاذ هاني. السعر 4,500 وشامل التوصيل.'], ['متاح', 'أيوه لسه متاح، تحب أحجزهولك؟'], ['تقسيط', 'فيه تقسيط على 6 شهور من غير فوايد.'], ['ميعاد', 'تحب أكلمك إمتى؟']];
  var log = document.getElementById('log'), q = document.getElementById('quick'), inp = document.getElementById('chat-in'), form = document.getElementById('chat-form'), sel = 0, list = [];
  function add(t) { var d = document.createElement('div'), p = document.createElement('p'); d.className = 'bub out'; p.textContent = t; d.appendChild(p); log.appendChild(d); log.scrollTop = log.scrollHeight; }
  function close() { q.hidden = true; list = []; }
  function choose(i) { inp.value = list[i][1]; close(); inp.focus(); }
  function show() {
    if (inp.value[0] !== '/') return close();
    var k = inp.value.slice(1).trim(); list = R.filter(function (r) { return r[0].indexOf(k) === 0; }); sel = 0;
    if (!list.length) return close();
    q.replaceChildren.apply(q, list.map(function (r, i) {
      var li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('b'); b.type = 'button'; s.textContent = '/' + r[0]; b.appendChild(s); b.appendChild(document.createTextNode(r[1])); if (!i) b.className = 'sel';
      b.addEventListener('click', function () { choose(i); }); li.appendChild(b); return li;
    })); q.hidden = false;
  }
  inp.addEventListener('input', show);
  inp.addEventListener('keydown', function (e) {
    if (q.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length; [].forEach.call(q.querySelectorAll('button'), function (b, i) { b.classList.toggle('sel', i === sel); }); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(sel); }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; add(v); inp.value = ''; close(); });
})();
