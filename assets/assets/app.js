/* Moto Academy — interaction layer (original code) */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          var bar = e.target.querySelector('.bar i');
          if (bar && bar.dataset.pct) bar.style.width = bar.dataset.pct + '%';
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.bar i').forEach(function (b) { if (b.dataset.pct) b.style.width = b.dataset.pct + '%'; });
  }

  /* ---------- morph buttons: idle -> running -> done ---------- */
  document.querySelectorAll('.morph').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.dataset.state === 'running' || btn.dataset.state === 'done') return;
      var label = btn.querySelector('.label .txt');
      var idleText = label ? label.textContent : '';
      btn.dataset.state = 'running';
      if (label && btn.dataset.running) label.textContent = btn.dataset.running;
      window.setTimeout(function () {
        btn.dataset.state = 'done';
        if (label && btn.dataset.done) label.textContent = btn.dataset.done;
        window.setTimeout(function () {
          if (btn.dataset.href) { window.location.href = btn.dataset.href; return; }
          btn.dataset.state = 'idle';
          if (label) label.textContent = idleText;
        }, 900);
      }, reduce ? 200 : 1100);
    });
  });

  /* ---------- expanding cards ---------- */
  document.querySelectorAll('.card').forEach(function (card) {
    var btn = card.querySelector('.expander');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = card.dataset.open === 'true';
      card.dataset.open = open ? 'false' : 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });

  /* ---------- BellNova ---------- */
  var bell = document.querySelector('.bell');
  if (bell) {
    var trigger = bell.querySelector('.icon-btn');
    var sheet = bell.querySelector('.sheet');
    trigger.addEventListener('click', function () {
      var open = sheet.dataset.open === 'true';
      sheet.dataset.open = open ? 'false' : 'true';
      trigger.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (!open) {
        bell.dataset.ring = 'true';
        window.setTimeout(function () { bell.dataset.ring = 'false'; }, 950);
        bell.dataset.unread = 'false';
      }
    });
    document.addEventListener('click', function (e) {
      if (!bell.contains(e.target)) sheet.dataset.open = 'false';
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sheet.dataset.open = 'false'; });
  }

  /* ---------- FlyShare ---------- */
  document.querySelectorAll('.flyshare').forEach(function (fs) {
    var btn = fs.querySelector('[data-fly]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = fs.dataset.open === 'true';
      fs.dataset.open = open ? 'false' : 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    document.addEventListener('click', function (e) { if (!fs.contains(e.target)) fs.dataset.open = 'false'; });
  });

  /* ---------- FlowLogin ---------- */
  var flow = document.querySelector('.flow');
  if (flow) {
    var modeBtn = flow.querySelector('[data-mode-toggle]');
    if (modeBtn) {
      modeBtn.addEventListener('click', function () {
        var reg = flow.dataset.mode === 'register';
        flow.dataset.mode = reg ? 'login' : 'register';
        modeBtn.textContent = reg ? 'أنشئ حسابًا جديدًا' : 'لدي حساب بالفعل';
        var title = flow.querySelector('[data-flow-title]');
        if (title) title.textContent = reg ? 'دخول العاملين' : 'حساب جديد';
      });
    }
    flow.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      flow.querySelectorAll('.field').forEach(function (f) {
        var input = f.querySelector('input');
        if (!input) return;
        var bad = !input.value || (input.type === 'password' && input.value.length < 6);
        f.dataset.error = bad ? 'true' : 'false';
        if (bad) ok = false;
      });
      if (!ok) {
        var first = flow.querySelector('.field[data-error="true"] input');
        if (first) first.focus();
        return;
      }
      var btn = flow.querySelector('.morph');
      if (btn) btn.click();
      var note = flow.querySelector('.flow-note');
      if (note) window.setTimeout(function () {
        note.textContent = 'وضع معاينة: لا يوجد تسجيل حقيقي، ولا تُرسل أي بيانات.';
        note.hidden = false;
      }, 1400);
    });
  }

  /* ---------- ScanPulse ---------- */
  var scan = document.querySelector('.scan');
  if (scan) {
    var form = scan.querySelector('form');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      var code = (input && input.value || '').trim();
      var out = scan.querySelector('.scan-result');
      if (out) {
        var codeCell = out.querySelector('[data-code]');
        var nameCell = out.querySelector('[data-name]');
        var dateCell = out.querySelector('[data-date]');
        if (codeCell) codeCell.textContent = code || '—';
        if (nameCell) nameCell.textContent = 'متدرب تجريبي — معاينة';
        if (dateCell) dateCell.textContent = new Date().toLocaleDateString('ar-EG');
      }
      var btn = scan.querySelector('.morph');
      if (btn) btn.click();
      window.setTimeout(function () { scan.dataset.state = 'found'; }, reduce ? 200 : 1250);
    });
  }
})();
