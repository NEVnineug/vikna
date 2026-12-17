import { SITE, STATS, STEPS, PROFILES, REVIEW_VIDEOS, PRICES, telLink, viberLink } from './data.mjs';
import { esc, u, img, imgSrc, icon, kicker, money } from './html.mjs';
import { leadForm } from './layout.mjs';

let uid = 0;
const nextId = (p) => `${p}${++uid}`;

export const leadAttrs = ({ title = '', text = '', source = '', interest = '', image = '' } = {}) =>
  `data-lead${title ? ` data-lead-title="${esc(title)}"` : ''}${text ? ` data-lead-text="${esc(text)}"` : ''}${source ? ` data-source="${esc(source)}"` : ''}${interest ? ` data-interest="${esc(interest)}"` : ''}${image ? ` data-lead-img="${imgSrc(image, 400)}"` : ''}`;

export const btn = (label, { href, lead, cls = 'btn--primary', ic = 'arrow', attrs = '' } = {}) => href
  ? `<a class="btn ${cls}" href="${href}" ${attrs}><span>${label}</span>${ic ? icon(ic) : ''}</a>`
  : `<button class="btn ${cls}" type="button" ${leadAttrs(lead || {})} ${attrs}><span>${label}</span>${ic ? icon(ic) : ''}</button>`;

export const callBtn = (cls = 'btn--ghost') => `<a class="btn ${cls}" href="${telLink}">${icon('phone')}<span>${SITE.phoneHuman}</span></a>`;

export function head({ num, kick, title, lead, action = '', cls = '', center = false }) {
  return `<div class="shead${center ? ' shead--center' : ''} ${cls}" data-reveal>
  <div class="shead__main">
    ${kick ? kicker(num, kick) : ''}
    <h2 class="h2">${title}</h2>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>
  ${action ? `<div class="shead__action">${action}</div>` : ''}
</div>`;
}

/* ---------- Inner page hero ---------- */
export function pageHero({ eyebrow, title, lead, bullets = [], primary, secondary, image, imageAlt, badge = true, note = '' }) {
  return `<section class="phero">
  <div class="container phero__grid">
    <div class="phero__copy">
      ${eyebrow ? `<p class="phero__eyebrow"><span class="dot"></span>${eyebrow}</p>` : ''}
      <h1 class="h1">${title}</h1>
      ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
      ${bullets.length ? `<ul class="ticks ticks--hero">${bullets.map((b) => `<li>${icon('check')}${b}</li>`).join('')}</ul>` : ''}
      <div class="btn-row">${primary || ''}${secondary || ''}</div>
      ${note ? `<p class="phero__note">${note}</p>` : ''}
    </div>
    <div class="phero__media">
      <div class="frame frame--cross">${img(image, imageAlt, { eager: true, sizes: '(min-width: 1000px) 46vw, 100vw' })}</div>
      ${badge ? seal() : ''}
    </div>
  </div>
</section>`;
}

export const seal = (cls = '') => `<div class="seal ${cls}" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="sealpath" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#sealpath">акція до кінця місяця · акція до кінця місяця · </textPath></text></svg><b>−35%</b></div>`;

/* ---------- Trust: stats + award + certificates ---------- */
export function trust({ num = '', withCerts = true } = {}) {
  return `<section class="section section--ink trust" id="dovira">
  <div class="container">
    ${head({ num, kick: 'Чому нам довіряють', title: 'Нам довіряють уже понад <span class="hl">14 750</span> родин', lead: 'Багато років поспіль люди обирають саме нас — і голосують за «Вікна Двері Чернівці» у премії «Народний бренд».' })}
    <dl class="stats" data-reveal>
      ${STATS.map((s) => `<div class="stat"><dt class="stat__value"><span data-count="${s.value.replace(/\s/g, '')}">${s.value}</span>${s.unit ? `<small>${s.unit}</small>` : ''}</dt><dd class="stat__label">${s.label}</dd></div>`).join('')}
    </dl>
    <div class="award" data-reveal>
      <button class="award__media frame" type="button" data-lightbox="award" data-src="${imgSrc('award-2023')}" data-caption="Нагороди «Народний бренд»">${img('award-2023', 'Нагороди «Народний бренд» компанії Вікна Двері Чернівці', { sizes: '(min-width: 1000px) 50vw, 100vw' })}</button>
      <div class="award__copy">
        <p class="award__tag">${icon('award')}Народний бренд</p>
        <h3 class="h3">1 місце в номінації «Магазин вікон і дверей»</h3>
        <p>У 2023 році ми отримали ще одну найвищу нагороду в голосуванні «Народний бренд». Перше місце ми посідали і в 2021 році — це оцінка тих, хто вже живе з нашими вікнами та дверима.</p>
        ${withCerts ? `<div class="certs">
          <p class="certs__title">Актуальні сертифікати якості</p>
          <div class="certs__list">
            ${['cert-1', 'cert-2'].map((c, i) => `<button class="cert" type="button" data-lightbox="certs" data-src="${imgSrc(c)}" data-caption="Сертифікат якості ${i + 1}">${img(c, `Сертифікат якості продукції ${i + 1}`, { sizes: '120px' })}<span>${icon('zoom', 'i i--sm')}</span></button>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Process ---------- */
export function process({ num = '', thing = 'вікна або двері', source = 'Як замовити' } = {}) {
  return `<section class="section process">
  <div class="container">
    ${head({ num, kick: 'Як замовити', title: 'Замовлення без поїздок в офіс — у 4 кроки', lead: `Усе можна вирішити з дому: від консультації до встановлення. Ваша присутність потрібна лише на замірі та монтажі.`, action: btn('Викликати замірника', { lead: { title: 'Безкоштовний виклик замірника', text: 'Залиште номер — менеджер узгодить зручний для вас час. Замірники працюють без вихідних.', source } }) })}
    <ol class="steps" data-reveal>
      ${STEPS.map((s, i) => `<li class="step${s.badge ? ' step--hl' : ''}">
        <span class="step__num">0${i + 1}</span>
        <h3 class="step__title">${s.title}${s.badge ? `<span class="badge">${s.badge}</span>` : ''}</h3>
        <p>${s.text.replace('рішення', thing === 'балкон' ? 'варіант балкона' : 'рішення')}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

/* ---------- Video reviews ---------- */
export function videos({ num = '', ids = REVIEW_VIDEOS, id = 'vidguky' } = {}) {
  const single = ids.length === 1;
  return `<section class="section section--paper videos" id="${id}">
  <div class="container">
    ${head({ num, kick: 'Відгуки', title: 'Що кажуть наші клієнти', lead: 'Справжні відео-відгуки людей, яким ми встановили вікна та двері.', action: single ? `<a class="link-arrow" href="${u('pro-nas/')}#vidguky">Більше відгуків ${icon('arrow', 'i i--sm')}</a>` : '' })}
    <div class="videos__grid${single ? ' videos__grid--single' : ''}" data-reveal>
      ${ids.map((v, i) => `<button class="yt" type="button" data-yt="${v}" aria-label="Відтворити відео-відгук ${i + 1}" style="--thumb:url('https://i.ytimg.com/vi/${v}/hqdefault.jpg')">
        <span class="yt__play">${icon('play')}</span><span class="yt__label">Відгук клієнта${ids.length > 1 ? ` · ${String(i + 1).padStart(2, '0')}` : ''}</span>
      </button>`).join('')}
    </div>
  </div>
</section>`;
}

/* ---------- Extra services: gift + abroad ---------- */
export function services({ num = '', thing = 'вікна', thingGen = 'вікон', gift = true } = {}) {
  const giftCard = `<article class="svc" data-reveal>
    <div class="svc__media">${img('gift', 'Вікна у подарунок', { sizes: '(min-width: 900px) 40vw, 100vw' })}</div>
    <div class="svc__body">
      <p class="svc__icon">${icon('gift')}</p>
      <h3 class="h3">Вікна у подарунок батькам чи родичам</h3>
      <p>Телефонуєте в офіс або залишаєте заявку й називаєте адресу. Майстри зроблять заміри та погодять усе з вами. Замовити можна дистанційно — з іншого міста чи з-за кордону, ваша присутність не обов'язкова.</p>
      ${btn('Замовити вікна у подарунок', { cls: 'btn--dark', lead: { title: 'Вікна у подарунок', text: 'Залиште контакти — розповімо детальніше про послугу та ціни.', source: 'Вікна у подарунок', interest: 'Вікна у подарунок' } })}
    </div>
  </article>`;
  const abroad = `<article class="svc svc--ink" data-reveal>
    <div class="svc__media">${img('europe', 'Доставка за кордон', { sizes: '(min-width: 900px) 40vw, 100vw' })}</div>
    <div class="svc__body">
      <p class="svc__icon">${icon('globe')}</p>
      <h3 class="h3">Доставляємо ${thing} за кордон</h3>
      <p>Доставляємо по всій Україні та за кордон: в Італію, Францію, Бельгію, Німеччину та інші країни Євросоюзу. Оплата готівкою, на картку або через Western Union.</p>
      ${btn('Дізнатися умови', { cls: 'btn--light', lead: { title: `Замовити ${thing} в Європу`, text: 'Залиште контакти — розповімо детальніше про доставку та ціни.', source: `${thing} за кордон`, interest: `Доставка ${thingGen} за кордон` } })}
    </div>
  </article>`;
  return `<section class="section services">
  <div class="container">
    ${head({ num, kick: 'Додаткові послуги', title: 'Замовити можна звідки завгодно' })}
    <div class="svc-grid${gift ? '' : ' svc-grid--one'}">${gift ? giftCard : ''}${abroad}</div>
  </div>
</section>`;
}

/* ---------- Final consult / contact block ---------- */
export function consult({ title = 'Не знаєте, що обрати?', text = 'Наші менеджери допоможуть! Залиште номер і отримайте безкоштовну консультацію та розрахунок вартості.', source = 'Фінальна форма', id = 'zayavka', interest = '' } = {}) {
  const fid = nextId('cf');
  return `<section class="section consult" id="${id}">
  <div class="container consult__grid">
    <div class="consult__form" data-reveal>
      ${kicker('', 'Безкоштовна консультація')}
      <h2 class="h2">${title}</h2>
      <p class="lead">${text}</p>
      ${leadForm({ id: fid, source, interest })}
    </div>
    <aside class="office" data-reveal>
      <div class="office__media frame">${img('office-front', 'Офіс «Вікна Двері Чернівці» на вул. Богдана Хмельницького, 2', { sizes: '(min-width: 1000px) 40vw, 100vw' })}</div>
      <div class="office__body">
        <p class="office__title">Завітайте в наш офіс</p>
        <ul class="office__list">
          <li>${icon('pin')}<span>${SITE.address}<br>м. ${SITE.city}</span></li>
          <li>${icon('clock')}<span>Офіс: ${SITE.officeHours}<br>Замірники: ${SITE.measurersHours}</span></li>
          <li>${icon('phone')}<a href="${telLink}">${SITE.phoneHuman}</a></li>
          <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
        </ul>
        <a class="link-arrow" href="${SITE.mapsLink}" target="_blank" rel="noopener">Прокласти маршрут ${icon('arrow', 'i i--sm')}</a>
      </div>
    </aside>
  </div>
</section>`;
}

/* ---------- Model catalogue ---------- */
export function models({ num = '', prefix, hits, rest, category, title, lead, catalogCount = '', hitLabel = 'Хіт продажів' }) {
  const card = (m, hit) => {
    const label = `Модель №${m.replace('b', '')}`;
    const name = `${prefix}-${m}`;
    return `<li class="model${hit ? ' model--hit' : ''}">
      <button class="model__btn" type="button" ${leadAttrs({ title: `${label} — ${category.toLowerCase()}`, text: 'Залиште контакти, щоб дізнатися ціну та забронювати знижку −35% на ці двері.', source: `Каталог: ${category}`, interest: `${category}, ${label}`, image: name })}>
        <span class="model__media">${img(name, `${category}: ${label}`, { sizes: '(min-width: 1200px) 260px, (min-width: 700px) 30vw, 46vw' })}</span>
        ${hit ? `<span class="model__badge">${icon('award', 'i i--sm')}${hitLabel}</span>` : ''}
        <span class="model__meta"><span class="model__name">${label}</span><span class="model__cta">Дізнатися ціну ${icon('arrow', 'i i--sm')}</span></span>
      </button>
    </li>`;
  };
  return `<section class="section models" id="katalog">
  <div class="container">
    ${head({ num, kick: 'Каталог', title, lead, action: `<div class="seg" role="group" aria-label="Фільтр моделей" data-filter><button type="button" class="seg__btn is-on" data-f="all" aria-pressed="true">Усі моделі</button><button type="button" class="seg__btn" data-f="hit" aria-pressed="false">${hitLabel}</button></div>` })}
    <ul class="models__grid" data-filter-list data-reveal>
      ${hits.map((m) => card(m, true)).join('')}
      ${rest.map((m) => card(m, false)).join('')}
      <li class="model model--catalog">
        <div class="catalog-card">
          ${icon('catalog', 'i i--xl')}
          <p class="catalog-card__title">Повний каталог${catalogCount ? ` — ${catalogCount}` : ''}</p>
          <p>Усі моделі на сайті не вмістяться — надішлемо каталог у Viber або Telegram.</p>
          ${btn('Отримати каталог', { cls: 'btn--dark btn--sm', lead: { title: 'Отримайте повний каталог', text: `Надішлемо повний каталог (${catalogCount || 'усі моделі'}) у Viber або Telegram. За цим номером забронюємо знижку −35%.`, source: `Каталог (${category})`, interest: `Повний каталог: ${category}` } })}
        </div>
      </li>
    </ul>
  </div>
</section>`;
}

/* ---------- Catalogue band ---------- */
export function catalogBand({ count, category, img: picture }) {
  return `<section class="cband">
  <div class="container cband__in" data-reveal>
    <div class="cband__media">${img(picture, '', { sizes: '(min-width: 900px) 30vw, 100vw' })}</div>
    <div class="cband__copy">
      ${kicker('', 'Безкоштовно')}
      <h2 class="h2">Отримайте повний каталог — ${count}</h2>
      <p>Усі варіанти на сайті не вмістяться, тому ми надсилаємо повний каталог усім охочим у Viber або Telegram. За вашим номером забронюємо знижку −35%.</p>
    </div>
    <div class="cband__cta">
      ${btn('Отримати каталог', { lead: { title: 'Отримайте повний каталог', text: `Надішлемо каталог (${count}) у Viber або Telegram.`, source: `Каталог (${category})`, interest: `Повний каталог: ${category}` } })}
      <p class="cband__icons">${icon('viber')}${icon('telegram')} Viber або Telegram</p>
    </div>
  </div>
</section>`;
}

/* ---------- Gallery ---------- */
export function gallery({ num = '', names, alt, title = 'Наші виконані роботи', lead = '', id = 'roboty', group }) {
  const g = group || id;
  return `<section class="section gallery-sec" id="${id}">
  <div class="container">
    ${head({ num, kick: 'Портфоліо', title, lead })}
    <div class="gallery gallery--${Math.min(names.length, 8)}" data-reveal>
      ${names.map((n, i) => `<button class="gallery__item" type="button" data-lightbox="${g}" data-src="${imgSrc(n)}" data-caption="${esc(alt)} — фото ${i + 1}">${img(n, `${alt} — фото ${i + 1}`, { sizes: '(min-width: 1000px) 33vw, 50vw' })}<span class="gallery__zoom">${icon('zoom')}</span></button>`).join('')}
    </div>
  </div>
</section>`;
}

/* ---------- Real cases with specs ---------- */
export function cases({ num = '', list, prefix, title, lead, category }) {
  return `<section class="section section--paper cases">
  <div class="container">
    ${head({ num, kick: 'Реальні об\'єкти', title, lead })}
    <div class="cases__grid" data-reveal>
      ${list.map((c, i) => `<article class="case">
        <button class="case__media" type="button" data-lightbox="${prefix}-cases" data-src="${imgSrc(`${prefix}-case-${i + 1}`)}" data-caption="${esc(`${category}: ${c.place}`)}">${img(`${prefix}-case-${i + 1}`, `${category}, встановлені: ${c.place}`, { sizes: '(min-width: 1000px) 30vw, (min-width: 640px) 50vw, 100vw' })}</button>
        <div class="case__body">
          <p class="case__place">${icon('pin', 'i i--sm')}${c.place}<span>${c.area}</span></p>
          <dl class="case__specs">${c.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>`;
}

/* ---------- Advantages (3 pillars) ---------- */
export function pillars({ num = '', items, title = 'Переваги, за які нас обирають', kick = 'Переваги', extra = '' }) {
  return `<section class="section pillars">
  <div class="container">
    ${head({ num, kick, title })}
    <div class="pillars__grid" data-reveal>
      ${items.map((p, i) => `<article class="pillar"><span class="pillar__icon">${icon(p.icon)}</span><span class="pillar__num">0${i + 1}</span><h3 class="h3">${p.title}</h3><p>${p.text}</p></article>`).join('')}
    </div>
    ${extra}
  </div>
</section>`;
}

/* ---------- Accordion ---------- */
export function accordion(items) {
  return `<div class="acc" data-reveal>${items.map(([q, a], i) => `<details class="acc__item"${i === 0 ? ' open' : ''}><summary class="acc__q">${q}<span class="acc__icon" aria-hidden="true"></span></summary><div class="acc__a">${a}</div></details>`).join('')}</div>`;
}

export const ul = (arr) => `<ul class="list">${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;

/* ---------- Price table ---------- */
export function priceTable({ withSizes = true } = {}) {
  return `<div class="ptable" data-reveal>
  <table>
    <caption class="sr-only">Орієнтовна вартість конструкцій</caption>
    <thead><tr><th scope="col">Тип конструкції</th><th scope="col">Вартість від</th></tr></thead>
    <tbody>${PRICES.map(([t, p]) => `<tr><th scope="row">${t}</th><td><b>${money(p)}</b> грн</td></tr>`).join('')}</tbody>
  </table>
  ${withSizes ? `<div class="ptable__sizes"><p class="ptable__sub">Розміри конструкцій</p><p><span>Ширина</span><b>500–2800 мм</b></p><p><span>Висота</span><b>600–2600 мм</b></p></div>` : ''}
</div>`;
}

/* ---------- Brand strip ---------- */
export function brands({ list = PROFILES, title = 'Профілі, з якими ми працюємо' } = {}) {
  return `<section class="brands" aria-label="${title}">
  <div class="container brands__in">
    <p class="brands__title">${title}</p>
    <ul class="brands__list">${list.map((b) => `<li>${b}</li>`).join('')}</ul>
  </div>
</section>`;
}

/* ---------- Quiz ---------- */
// steps: [{q, hint, type:'tiles'|'chips'|'text', name, options:[{label, img}], optional}]
export function quiz({ id, title, subtitle = '', steps, source, interest, finalNote = 'Також за цим номером закріпимо знижку −35%.' }) {
  const total = steps.length + 1;
  const stepHtml = steps.map((s, i) => {
    let body = '';
    if (s.type === 'tiles') {
      body = `<div class="tiles tiles--${s.options.length > 4 ? 'many' : s.options.length}">${s.options.map((o) => `<label class="tile"><input type="radio" name="${esc(s.name)}" value="${esc(o.label)}"${s.optional ? '' : ' required'}><span class="tile__box">${o.img ? `<span class="tile__img">${img(o.img, '', { sizes: '200px' })}</span>` : `<span class="tile__img tile__img--empty">?</span>`}<span class="tile__label">${o.label}</span></span></label>`).join('')}</div>`;
    } else if (s.type === 'chips') {
      body = `<div class="pick">${s.options.map((o) => `<label class="pick__item"><input type="radio" name="${esc(s.name)}" value="${esc(o)}"><span>${o}</span></label>`).join('')}</div>`;
    } else {
      body = `<div class="field"><label class="field__label" for="${id}-s${i}">${s.label || 'Ваша відповідь'}</label><input class="field__input" id="${id}-s${i}" type="text" name="${esc(s.name)}" placeholder="${esc(s.placeholder || '')}"></div>`;
    }
    return `<fieldset class="quiz__step" data-step${i === 0 ? '' : ' hidden'}${s.optional ? ' data-optional' : ''}>
      <legend class="quiz__q">${s.q}</legend>
      ${s.hint || s.optional ? `<p class="quiz__hint">${s.hint || 'Цей крок не обов\'язковий — можна пропустити.'}</p>` : ''}
      ${body}
    </fieldset>`;
  }).join('');
  return `<div class="quiz" data-quiz id="${id}">
  <div class="quiz__main">
    <div class="quiz__top">
      <p class="quiz__title">${title}</p>
      ${subtitle ? `<p class="quiz__sub">${subtitle}</p>` : ''}
      <div class="quiz__progress"><span class="quiz__count">Крок <b data-quiz-n>1</b> з ${total}</span><span class="quiz__bar"><span data-quiz-bar style="width:${100 / total}%"></span></span></div>
    </div>
    <form class="quiz__form" data-lead-form data-quiz-form novalidate>
      <input type="hidden" name="source" value="${esc(source)}">
      <input type="hidden" name="interest" value="${esc(interest)}">
      <div class="hp" aria-hidden="true"><label>Не заповнюйте<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
      ${stepHtml}
      <fieldset class="quiz__step quiz__step--final" data-step hidden>
        <legend class="quiz__q">Куди надіслати розрахунок?</legend>
        <p class="quiz__hint">Залиште контакти — надішлемо розрахунок вартості у Viber, Telegram або зателефонуємо. ${finalNote}</p>
        <fieldset class="chips"><legend class="sr-only">Спосіб зв'язку</legend>
          <label class="chip"><input type="radio" name="contact" value="Дзвінок" checked><span>${icon('phone')}Дзвінок <small>рекомендуємо</small></span></label>
          <label class="chip"><input type="radio" name="contact" value="Viber"><span>${icon('viber')}Viber</span></label>
          <label class="chip"><input type="radio" name="contact" value="Telegram"><span>${icon('telegram')}Telegram</span></label>
        </fieldset>
        <div class="lead-form__fields lead-form__fields--row">
          <div class="field"><label class="field__label" for="${id}-name">Ваше ім'я</label><input class="field__input" id="${id}-name" name="name" type="text" autocomplete="given-name" placeholder="Як до вас звертатися?"></div>
          <div class="field"><label class="field__label" for="${id}-phone">Телефон <span aria-hidden="true">*</span></label><input class="field__input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required aria-describedby="${id}-err"><p class="field__error" id="${id}-err" role="alert"></p></div>
        </div>
      </fieldset>
      <div class="quiz__nav">
        <button class="btn btn--ghost" type="button" data-quiz-back hidden>${icon('arrow', 'i i--flip')}<span>Назад</span></button>
        <button class="btn btn--dark" type="button" data-quiz-next><span>Далі</span>${icon('arrow')}</button>
        <button class="btn btn--primary" type="submit" data-quiz-submit hidden><span>Отримати розрахунок</span>${icon('arrow')}</button>
      </div>
    </form>
  </div>
  <aside class="quiz__aside">
    <div class="quiz__discount"><span>−35%</span>знижка закріплюється за вашим номером</div>
    <ul class="ticks ticks--light">
      <li>${icon('check')}Розрахунок враховує доставку, монтаж і вартість виробів</li>
      <li>${icon('check')}Безкоштовний замір у зручний час</li>
      <li>${icon('check')}Гарантія до 15 років</li>
    </ul>
    <p class="quiz__manager">Відповідає менеджер «Вікна Двері Чернівці»<br><a href="${telLink}">${SITE.phoneHuman}</a></p>
  </aside>
</div>`;
}

export const quizSection = ({ num = '', kick = 'Онлайн-розрахунок', title, lead, quizHtml, id = 'rozrahunok' }) => `<section class="section section--paper quiz-sec" id="${id}">
  <div class="container">
    ${head({ num, kick, title, lead })}
    <div data-reveal>${quizHtml}</div>
  </div>
</section>`;

export const Q = {
  placeWin: { q: 'Куди вам потрібні вікна?', name: 'Приміщення', type: 'tiles', options: [{ label: 'Будинок', img: 'q-house' }, { label: 'Квартира', img: 'q-flat' }, { label: 'Офіс', img: 'q-office' }, { label: 'Інше' }] },
  colorWin: { q: 'Якого кольору мають бути вікна?', name: 'Колір вікон', type: 'tiles', options: [{ label: 'Білий', img: 'q-white' }, { label: 'Під дерево', img: 'q-wood' }, { label: 'Темний', img: 'q-dark' }, { label: 'Інше' }] },
  typeWin: { q: 'Який тип вікна вас цікавить?', name: 'Тип вікна', type: 'tiles', options: [{ label: 'Одностулкове', img: 'q-w1' }, { label: 'Двостулкове', img: 'q-w2' }, { label: 'Тристулкове', img: 'q-w3' }, { label: 'Балконний блок', img: 'q-wbalc' }, { label: 'Інше' }] },
  countWin: { q: 'Скільки вікон вам потрібно?', name: 'Кількість вікон', type: 'chips', optional: true, options: ['1', '2', '3', '4', '5 і більше', 'Ще не знаю'] },
  placeDoor: { q: 'Куди вам потрібні двері?', name: 'Приміщення', type: 'tiles', options: [{ label: 'Будинок / квартира', img: 'q-house' }, { label: 'Балкон', img: 'q-balcdoor' }, { label: 'Офіс', img: 'q-office' }, { label: 'Інше' }] },
  placeDoor5: { q: 'Куди вам потрібні двері?', name: 'Приміщення', type: 'tiles', options: [{ label: 'В будинок', img: 'q-house' }, { label: 'В квартиру', img: 'q-flatdoor' }, { label: 'На балкон', img: 'q-balcdoor' }, { label: 'Комерційне приміщення', img: 'q-office' }, { label: 'Інше' }] },
  colorDoor: { q: 'Якого кольору мають бути двері?', name: 'Колір дверей', type: 'tiles', options: [{ label: 'Білий', img: 'c-white' }, { label: 'Коричневий', img: 'c-brown' }, { label: 'Темний', img: 'c-dark' }, { label: 'Світлий', img: 'c-light' }, { label: 'Сірий', img: 'c-grey' }, { label: 'Антрацит', img: 'c-anthr' }, { label: 'Чорний', img: 'c-black' }, { label: 'Інший / не знаю' }] },
  typeDoor: { q: 'Який вид дверей вас цікавить?', name: 'Вид дверей', type: 'tiles', options: [{ label: 'Одинарні', img: 'q-door1' }, { label: 'Полуторні', img: 'q-door15' }, { label: 'Подвійні', img: 'q-door2' }] },
  countDoor: { q: 'Скільки дверей вам потрібно?', name: 'Кількість дверей', type: 'chips', optional: true, options: ['1', '2', '3', '4', '5 і більше', 'Ще не знаю'] },
  sizeDoor: { q: 'Вкажіть розмір дверей', name: 'Розмір', type: 'text', optional: true, label: 'Ширина × висота, мм', placeholder: 'Наприклад, 900 × 2100', hint: 'Якщо не знаєте розміру — просто натисніть «Далі». Точні заміри зробимо безкоштовно.' },
  typeInt: { q: 'Який вид міжкімнатних дверей вас цікавить?', name: 'Вид дверей', type: 'tiles', options: [{ label: 'Одностулкові', img: 'q-int1' }, { label: 'Двостулкові', img: 'q-int2' }, { label: 'Розсувні', img: 'q-int-slide' }] },
  colorInt: { q: 'Якого кольору мають бути двері?', name: 'Колір дверей', type: 'tiles', options: [{ label: 'Білий', img: 'ci-white' }, { label: 'Дуб британський', img: 'ci-brit' }, { label: 'Дуб темний', img: 'ci-dark' }, { label: 'Дуб світлий', img: 'ci-light' }, { label: 'Інший колір' }] },
};
