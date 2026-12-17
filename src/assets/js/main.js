/* Вікна Двері Чернівці — site behaviour (no dependencies) */
(() => {
  'use strict';

  /* ---------------------------------------------------------------
     Lead delivery. Default: FormSubmit (sends an e-mail to the company
     address; the very first request asks the owner to confirm the
     address once). Replace `endpoint` with your CRM / Telegram-bot
     webhook if needed — payload is a flat JSON object.
     --------------------------------------------------------------- */
  const CONFIG = Object.assign({
    endpoint: 'https://formsubmit.co/ajax/vikna.chernivtsi@gmail.com',
    subject: 'Нова заявка з сайту vikna.cv.ua',
    timeout: 15000,
  }, window.VIKNA_CONFIG || {});

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- header: stuck state, mobile nav ---------- */
  const header = $('[data-header]') || $('.header');
  const mbar = $('.mbar');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-stuck', y > 8);
    if (mbar) mbar.classList.toggle('is-on', y > 380);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('[data-burger]');
  const nav = $('#site-nav');
  const setNav = (open) => {
    document.body.classList.toggle('nav-open', open);
    if (burger) { burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Меню'); }
    if (open && header) document.documentElement.style.setProperty('--nav-top', header.getBoundingClientRect().bottom + 'px');
  };
  if (burger && nav) {
    burger.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1000) setNav(false); });
  }

  /* dropdowns */
  $$('[data-dd]').forEach((dd) => {
    const btn = $('button', dd);
    const set = (open) => { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(!dd.classList.contains('is-open')));
    if (finePointer) {
      let t;
      dd.addEventListener('mouseenter', () => { if (window.innerWidth > 1000) { clearTimeout(t); set(true); } });
      dd.addEventListener('mouseleave', () => { if (window.innerWidth > 1000) t = setTimeout(() => set(false), 160); });
    }
    dd.addEventListener('focusout', (e) => { if (window.innerWidth > 1000 && !dd.contains(e.relatedTarget)) set(false); });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target) && window.innerWidth > 1000) set(false); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('[data-dd].is-open').forEach((dd) => { dd.classList.remove('is-open'); $('button', dd).setAttribute('aria-expanded', 'false'); });
    if (document.body.classList.contains('nav-open')) setNav(false);
  });

  /* ---------- promo deadline (end of current month) ---------- */
  const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const now = new Date();
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const daysLeft = last.getDate() - now.getDate() + 1;
  const plural = (n, f) => { const a = n % 10, b = n % 100; return f[(a === 1 && b !== 11) ? 0 : (a >= 2 && a <= 4 && (b < 10 || b >= 20)) ? 1 : 2]; };
  $$('[data-deadline]').forEach((el) => { el.textContent = `до ${last.getDate()} ${months[last.getMonth()]}`; });
  $$('[data-days]').forEach((el) => { el.textContent = daysLeft <= 1 ? 'Останній день акції' : `До кінця акції ${plural(daysLeft, ['залишився', 'залишилося', 'залишилося'])} ${daysLeft} ${plural(daysLeft, ['день', 'дні', 'днів'])}`; });

  /* ---------- phone helpers ---------- */
  const digits = (v) => v.replace(/\D/g, '');
  const formatPhone = (v) => {
    let d = digits(v);
    if (!d) return '';
    if (d.startsWith('0')) d = '38' + d;
    else if (d.startsWith('8') && d.length > 1 && d[1] === '0') d = '3' + d;
    // "50 123 45 67" typed/pasted without the leading 0 — UA mobile codes start with 5–9
    else if (/^[5-9]/.test(d) && d.length <= 9 && !/^\+/.test(v.trim())) d = '380' + d;
    // number pasted over the "+38 (0" prefill: "+38 (0" + "067…" or "+38 (0" + "+38067…"
    if (d.startsWith('380380')) d = d.slice(3);
    else if (d.startsWith('3800')) d = '380' + d.slice(4);
    if (!d.startsWith('380')) return '+' + d.slice(0, 15);
    d = d.slice(0, 12);
    const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)];
    let out = '+' + p[0];
    if (p[1]) out += ' (' + p[1];
    if (p[1].length === 3) out += ')';
    if (p[2]) out += ' ' + p[2];
    if (p[3]) out += '-' + p[3];
    if (p[4]) out += '-' + p[4];
    return out;
  };
  const validPhone = (v) => { const d = digits(v); return d.startsWith('380') ? d.length === 12 : d.length >= 10 && d.length <= 15; };

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.matches && el.matches('input[type="tel"]')) {
      const atEnd = el.selectionStart === el.value.length;
      el.value = formatPhone(el.value);
      if (atEnd) el.setSelectionRange(el.value.length, el.value.length);
      if (el.getAttribute('aria-invalid') === 'true' && validPhone(el.value)) setErr(el, '');
    }
  });
  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (el.matches && el.matches('input[type="tel"]') && !el.value) el.value = '+38 (0';
  });
  document.addEventListener('focusout', (e) => {
    const el = e.target;
    if (el.matches && el.matches('input[type="tel"]') && digits(el.value).length <= 3) el.value = '';
  });

  function setErr(input, msg) {
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
  }

  /* ---------- analytics hooks (no-op unless tags are installed) ---------- */
  function track(payload) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'generate_lead', lead_source: payload.source || '', lead_interest: payload.interest || '' });
      if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead');
    } catch (_) { /* ignore */ }
  }

  /* ---------- form submission ---------- */
  async function send(form) {
    const fd = new FormData(form);
    if (fd.get('_honey')) return true; // bot
    const payload = {};
    for (const [k, v] of fd.entries()) {
      if (k === '_honey' || v === '') continue;
      payload[k] = payload[k] ? payload[k] + ', ' + v : v;
    }
    payload.page = document.title;
    payload.url = location.href;
    const body = Object.assign({ _subject: `${CONFIG.subject}: ${payload.interest || payload.source || ''}`.trim(), _template: 'table', _captcha: 'false' }, payload);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CONFIG.timeout);
    try {
      const res = await fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      track(payload);
      return true;
    } finally { clearTimeout(timer); }
  }

  function showSuccess(form) {
    const tpl = $('#tpl-success');
    const box = tpl.content.firstElementChild.cloneNode(true);
    const host = form.closest('[data-quiz]') ? form.closest('.quiz__main') : form;
    if (host === form) { form.replaceWith(box); } else { host.innerHTML = ''; host.appendChild(box); }
    box.setAttribute('tabindex', '-1');
    box.focus({ preventScroll: true });
  }

  function showFail(form) {
    let note = $('.form-fail', form);
    if (!note) {
      note = document.createElement('p');
      note.className = 'field__error form-fail';
      note.setAttribute('role', 'alert');
      form.appendChild(note);
    }
    note.innerHTML = 'Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам: <a href="tel:+380503884113" style="text-decoration:underline">+38 (050) 388-41-13</a>';
  }

  document.addEventListener('submit', async (e) => {
    const form = e.target.closest('[data-lead-form]');
    if (!form) return;
    e.preventDefault();
    const phone = $('input[type="tel"]', form);
    if (phone && !validPhone(phone.value)) {
      setErr(phone, phone.value ? 'Перевірте номер: потрібно 10 цифр, наприклад 050 123 45 67' : 'Вкажіть номер телефону, щоб ми могли зв\'язатися з вами');
      phone.focus();
      return;
    }
    const btn = $('button[type="submit"]', form);
    btn.setAttribute('aria-busy', 'true');
    const label = $('span', btn);
    const prev = label ? label.textContent : '';
    if (label) label.textContent = 'Надсилаємо…';
    try {
      await send(form);
      showSuccess(form);
      const modal = form.closest('dialog');
      if (modal) modal.dataset.done = '1';
    } catch (err) {
      showFail(form);
      btn.removeAttribute('aria-busy');
      if (label) label.textContent = prev;
    }
  });

  /* ---------- lead modal ---------- */
  const modal = $('#lead-modal');
  const modalFormHTML = modal ? $('.modal__main', modal).innerHTML : '';
  const defaults = modal ? { title: $('[data-lead-title-el]', modal).textContent, text: $('[data-lead-text-el]', modal).textContent } : {};
  let lastTrigger = null;

  function openLead(trigger) {
    if (!modal) return;
    if (modal.dataset.done) { $('.modal__main', modal).innerHTML = modalFormHTML; delete modal.dataset.done; }
    const d = trigger.dataset;
    $('[data-lead-title-el]', modal).textContent = d.leadTitle || defaults.title;
    $('[data-lead-text-el]', modal).textContent = d.leadText || defaults.text;
    $('input[name="source"]', modal).value = d.source || 'Кнопка на сайті';
    $('input[name="interest"]', modal).value = d.interest || '';
    const ctx = $('[data-lead-ctx]', modal);
    if (d.leadImg) {
      $('[data-lead-img]', modal).src = d.leadImg;
      $('[data-lead-ctx-text]', modal).textContent = d.interest || '';
      ctx.hidden = false;
    } else ctx.hidden = true;
    lastTrigger = trigger;
    document.body.classList.add('has-modal');
    modal.showModal();
    const first = $('input[type="tel"]', modal);
    if (first && finePointer) setTimeout(() => first.focus(), 50);
  }
  if (modal) {
    modal.addEventListener('close', () => { document.body.classList.remove('has-modal'); if (lastTrigger) lastTrigger.focus({ preventScroll: true }); });
    modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-close]')) modal.close(); });
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead]');
    if (t) { e.preventDefault(); setNav(false); openLead(t); }
  });

  /* ---------- lightbox ---------- */
  const lb = $('#lightbox');
  let lbItems = [], lbIndex = 0;
  const lbShow = (i) => {
    lbIndex = (i + lbItems.length) % lbItems.length;
    const it = lbItems[lbIndex];
    const im = $('[data-lb-img]', lb);
    im.src = it.dataset.src;
    im.alt = it.dataset.caption || '';
    $('[data-lb-cap]', lb).textContent = `${it.dataset.caption || ''}${lbItems.length > 1 ? `  ·  ${lbIndex + 1} / ${lbItems.length}` : ''}`;
    $$('.lightbox__nav', lb).forEach((b) => { b.hidden = lbItems.length < 2; });
  };
  if (lb) {
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-lightbox]');
      if (!t) return;
      lbItems = $$(`[data-lightbox="${t.dataset.lightbox}"]`);
      lbShow(lbItems.indexOf(t));
      document.body.classList.add('has-modal');
      lb.showModal();
    });
    lb.addEventListener('close', () => document.body.classList.remove('has-modal'));
    lb.addEventListener('click', (e) => {
      if (e.target.closest('[data-lb-prev]')) return lbShow(lbIndex - 1);
      if (e.target.closest('[data-lb-next]')) return lbShow(lbIndex + 1);
      if (e.target === lb || e.target.closest('[data-close]') || e.target.classList.contains('lightbox__fig')) lb.close();
    });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

  /* ---------- lite YouTube ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-yt]');
    if (!t || t.classList.contains('is-playing')) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${t.dataset.yt}?autoplay=1&rel=0`;
    f.title = 'Відео-відгук клієнта';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    t.classList.add('is-playing');
    t.appendChild(f);
  });

  /* ---------- map: load on demand ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-map]');
    if (!t) return;
    const box = t.closest('.map');
    const f = document.createElement('iframe');
    f.src = t.dataset.map;
    f.title = 'Карта: офіс Вікна Двері Чернівці';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    box.appendChild(f);
    $('.map__ph', box).remove();
  });

  /* ---------- quiz ---------- */
  $$('[data-quiz]').forEach((quiz) => {
    const form = $('[data-quiz-form]', quiz);
    const steps = $$('[data-step]', form);
    const back = $('[data-quiz-back]', form);
    const next = $('[data-quiz-next]', form);
    const submit = $('[data-quiz-submit]', form);
    const n = $('[data-quiz-n]', quiz);
    const bar = $('[data-quiz-bar]', quiz);
    let i = 0;
    const go = (to) => {
      steps[i].hidden = true;
      i = Math.max(0, Math.min(steps.length - 1, to));
      steps[i].hidden = false;
      back.hidden = i === 0;
      const isLast = i === steps.length - 1;
      next.hidden = isLast;
      submit.hidden = !isLast;
      n.textContent = i + 1;
      bar.style.width = `${((i + 1) / steps.length) * 100}%`;
      const optional = steps[i].hasAttribute('data-optional');
      $('span', next).textContent = optional && !answered(steps[i]) ? 'Пропустити' : 'Далі';
      const top = quiz.getBoundingClientRect().top;
      if (top < 0) quiz.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    };
    const answered = (step) => $$('input', step).some((x) => (x.type === 'radio' ? x.checked : x.value.trim()));
    const valid = (step) => {
      if (step.hasAttribute('data-optional')) return true;
      const radios = $$('input[type="radio"]', step);
      return !radios.length || radios.some((r) => r.checked);
    };
    next.addEventListener('click', () => {
      if (!valid(steps[i])) {
        let hint = $('.quiz__need', steps[i]);
        if (!hint) { hint = document.createElement('p'); hint.className = 'field__error quiz__need'; hint.setAttribute('role', 'alert'); steps[i].appendChild(hint); }
        hint.textContent = 'Оберіть один із варіантів, щоб продовжити';
        return;
      }
      go(i + 1);
    });
    back.addEventListener('click', () => go(i - 1));
    form.addEventListener('change', (e) => {
      const step = steps[i];
      const hint = $('.quiz__need', step);
      if (hint) hint.remove();
      if (step.hasAttribute('data-optional')) $('span', next).textContent = 'Далі';
      if (e.target.type === 'radio' && e.target.name !== 'contact' && i < steps.length - 1) setTimeout(() => go(i + 1), reduceMotion ? 0 : 280);
    });
    form.addEventListener('input', () => { if (steps[i].hasAttribute('data-optional')) $('span', next).textContent = answered(steps[i]) ? 'Далі' : 'Пропустити'; });
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('input[type="text"]') && i < steps.length - 1) { e.preventDefault(); next.click(); }
    });
    go(0);
  });

  /* door chooser (switch between quizzes) */
  $$('[data-chooser]').forEach((wrap) => {
    const btns = $$('[data-choose]', wrap);
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('[data-choice]', wrap).forEach((p) => { p.hidden = p.dataset.choice !== b.dataset.choose; });
      const target = $(`[data-choice="${b.dataset.choose}"]`, wrap);
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }));
  });

  /* ---------- model filter ---------- */
  $$('[data-filter]').forEach((seg) => {
    const list = seg.closest('section').querySelector('[data-filter-list]');
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]');
      if (!b) return;
      $$('[data-f]', seg).forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      $$('.model', list).forEach((m) => m.classList.toggle('is-hidden', b.dataset.f === 'hit' && !m.classList.contains('model--hit') && !m.classList.contains('model--catalog')));
    });
  });

  /* ---------- profile gallery thumbs ---------- */
  $$('[data-thumbs]').forEach((wrap) => {
    const main = $('[data-main]', wrap.closest('.profile__media'));
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-full]');
      if (!b) return;
      $$('[data-full]', wrap).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      main.src = b.dataset.full;
      main.removeAttribute('srcset');
    });
  });

  /* ---------- reveal + counters ---------- */
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const countUp = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (!target || reduceMotion) return;
    const dur = 1400; const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]').forEach((el) => io.observe(el));
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  }
})();
