'use strict';
// نفس منطق السيستم: الجديد بالدور، القديم لصاحبه حتى لو موقوف، ولو محدش شغال يستنى.
(function () {
  var wheel = document.getElementById('wheel'), slot = document.getElementById('slot'), say = document.getElementById('say'), nextEl = document.getElementById('next');
  var seats = [].slice.call(wheel.querySelectorAll('.seat')), names = seats.map(function (s) { return s.querySelector('b').textContent; });
  var N = seats.length, on = seats.map(function () { return true; }), count = seats.map(function () { return 0; });
  var turn = 0, rot = 0, queue = [], waiting = [], busy = false, last = null, ci = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var people = ['هاني', 'سارة', 'محمود', 'دينا', 'طارق', 'مي', 'حسام', 'رنا'];
  var texts = ['بكام؟', 'لسه متاح؟', 'ممكن تفاصيل؟', 'فيه تقسيط؟'];
  var CH = { wa: ['--mint', 'واتساب'], fb: ['--sky', 'ماسنجر'], ig: ['--pink', 'إنستجرام'] };

  function wait(ms) { return new Promise(function (r) { setTimeout(r, still ? 0 : ms); }); }
  function pick() { for (var k = 0; k < N; k++) { var i = (turn + k) % N; if (on[i]) return i; } return -1; }
  function clients(n) { return n === 0 ? 'فاضي' : n === 1 ? 'عميل واحد' : n === 2 ? 'عميلين' : n < 11 ? n + ' عملاء' : n + ' عميل'; }
  function paint() {
    var nx = pick();
    seats.forEach(function (s, i) {
      s.classList.toggle('next', i === nx);
      s.setAttribute('aria-pressed', on[i]);
      s.querySelector('span').textContent = on[i] ? clients(count[i]) : 'موقوف';
    });
    nextEl.textContent = nx < 0 ? 'محدش' : names[nx];
  }
  function rotateTo(i) {
    var d = ((-i * 60 - rot) % 360 + 540) % 360 - 180;
    if (d === 0) return wait(0);
    rot += d; wheel.style.setProperty('--rot', rot + 'deg');
    return wait(800);
  }
  function ticket(l) {
    var t = document.createElement('div'); t.className = 'lead-tk'; t.style.setProperty('--c', 'var(' + CH[l.ch][0] + ')');
    t.appendChild(document.querySelector('[data-ch=' + l.ch + '] svg').cloneNode(true));
    var d = document.createElement('div'), b = document.createElement('b'); b.textContent = l.name; d.appendChild(b); d.appendChild(document.createTextNode(l.text)); t.appendChild(d);
    slot.replaceChildren(t); return t;
  }
  async function run() {
    if (busy) return; busy = true;
    while (queue.length) {
      var l = queue.shift(), i = l.back ? l.rep : pick(), t = ticket(l);
      if (i < 0) {
        waiting.push(l); say.textContent = 'محدش شغال. ' + l.name + ' في قايمة الانتظار (' + waiting.length + '). شغل أي موظف.';
        await wait(500); continue;
      }
      if (!l.back) turn = (i + 1) % N;
      await Promise.all([wait(500), rotateTo(i)]);
      t.classList.add('go'); await wait(380); t.remove();
      if (!l.back) count[i]++;
      seats[i].classList.remove('got'); void seats[i].offsetWidth; seats[i].classList.add('got');
      paint();
      var nx = pick();
      say.textContent = l.back ? l.name + ' رجع لـ' + names[i] + '، لأنه عميل قديم. الدور زي ما هو.' : l.name + ' من ' + CH[l.ch][1] + ' راح لـ' + names[i] + '. الجاي ' + (nx < 0 ? 'محدش' : names[nx]) + '.';
      last = { name: l.name, ch: l.ch, rep: i };
      document.querySelector('[data-ch=back]').disabled = false;
      await wait(250);
    }
    busy = false;
  }
  function send(ch) {
    if (queue.length > 5) return;
    if (ch === 'back') { if (last) queue.push({ back: true, rep: last.rep, name: last.name, ch: last.ch, text: 'أنا كلمتكم قبل كده' }); }
    else { queue.push({ ch: ch, name: people[ci % people.length], text: texts[ci % texts.length] }); ci++; }
    run();
  }
  document.querySelectorAll('.chips [data-ch]').forEach(function (b) { b.addEventListener('click', function () { send(b.dataset.ch); }); });
  seats.forEach(function (s, i) {
    s.addEventListener('click', function () {
      on[i] = !on[i]; paint();
      say.textContent = on[i] ? names[i] + ' رجع للدور.' : names[i] + ' موقوف، والدور هيعديه.';
      if (on[i] && waiting.length) { slot.replaceChildren(); queue = waiting.concat(queue); waiting = []; run(); }
    });
  });
  paint();
  if (!still) setTimeout(function () { if (!ci) send('wa'); }, 900);
})();
