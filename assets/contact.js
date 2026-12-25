'use strict';
(function () {
  var f = document.getElementById('demo'), err = document.getElementById('err'), box = document.getElementById('ready'), out = document.getElementById('out'), cfg = window.SL || {};
  var plan = new URLSearchParams(location.search).get('plan');
  if (plan) f.msg.value = 'مهتم بباقة ' + plan.slice(0, 40) + '.';
  function bad(el, m) { el.setAttribute('aria-invalid', 'true'); err.textContent = m; el.focus(); }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); err.textContent = ''; box.hidden = true;
    [f.elements.name, f.biz, f.phone].forEach(function (x) { x.removeAttribute('aria-invalid'); });
    var name = f.elements.name.value.trim(), biz = f.biz.value.trim(), ph = f.phone.value.replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }).replace(/[\s()-]/g, '');
    if (!name) return bad(f.elements.name, 'اكتب اسمك.');
    if (!biz) return bad(f.biz, 'اكتب شركتك بتبيع إيه.');
    if (!/^\+?\d{8,15}$/.test(ph)) return bad(f.phone, 'الرقم مش مظبوط. اكتبه أرقام بس، زي 01012345678.');
    var ch = [].filter.call(f.ch, function (c) { return c.checked; }).map(function (c) { return c.value; });
    var t = ['عايز تجربة لـ SyncLead', 'الاسم: ' + name, 'النشاط: ' + biz, 'الرقم: ' + ph, 'فريق المبيعات: ' + f.team.value];
    if (ch.length) t.push('العملاء من: ' + ch.join('، '));
    if (f.msg.value.trim()) t.push('ملاحظات: ' + f.msg.value.trim());
    t = t.join('\n'); out.textContent = t; box.hidden = false;
    var w = document.getElementById('go-wa'), m = document.getElementById('go-mail');
    if (cfg.whatsapp) { w.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(t); w.hidden = false; }
    if (cfg.email) { m.href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent('طلب تجربة SyncLead') + '&body=' + encodeURIComponent(t); m.hidden = false; }
    document.getElementById('nocontact').hidden = !!(cfg.whatsapp || cfg.email);
    box.focus();
  });
  document.getElementById('copy').addEventListener('click', function () {
    var b = this;
    function sel() { var r = document.createRange(); r.selectNodeContents(out); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    function ok() { b.textContent = 'اتنسخت'; setTimeout(function () { b.textContent = 'انسخها'; }, 2000); }
    if (navigator.clipboard) navigator.clipboard.writeText(out.textContent).then(ok, sel); else { sel(); if (document.execCommand('copy')) ok(); }
  });
})();
