'use strict';
(function () {
  var b = document.querySelector('.menu-btn'), n = document.getElementById('nav');
  function set(o) { n.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }
  b.addEventListener('click', function () { set(!n.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && n.classList.contains('open')) { set(false); b.focus(); } });
  var plans = document.getElementById('plans');
  if (plans) document.querySelectorAll('[name=bill]').forEach(function (r) {
    r.addEventListener('change', function () { plans.dataset.bill = r.value; });
    if (r.checked) plans.dataset.bill = r.value;
  });
})();
