import { SITE, telLink, viberLink } from './data.mjs';
import { esc, u, asset, icon, mark, SPRITE, imgSrc } from './html.mjs';

export const NAV = [
  { key: 'vikna', href: 'vikna/', label: 'Вікна' },
  {
    key: 'dveri', href: 'dveri/', label: 'Двері', children: [
      { key: 'dveri-mp', href: 'dveri-metaloplastykovi/', label: 'Металопластикові', note: 'Понад 2000 моделей', img: 'mp-1' },
      { key: 'dveri-br', href: 'dveri-vhidni-bronovani/', label: 'Вхідні броньовані', note: 'Від економ до еліт класу', img: 'br-1' },
      { key: 'dveri-mz', href: 'dveri-mizhkimnatni-chernivtsi/', label: 'Міжкімнатні', note: 'На 7% дешевше ринку', img: 'mz-1' },
    ],
  },
  { key: 'balkon', href: 'balkon-chernivtsi/', label: 'Балкони' },
  { key: 'facade', href: 'facede/', label: 'Фасади' },
  { key: 'about', href: 'pro-nas/', label: 'Про нас' },
  { key: 'contacts', href: 'kontakty/', label: 'Контакти' },
];

export function leadForm({ id, source, button = 'Отримати ціну зі знижкою', variant = '', name = true, messenger = true, interest = '' }) {
  const fid = (s) => `${id}-${s}`;
  return `<form class="lead-form ${variant}" data-lead-form novalidate>
  <input type="hidden" name="source" value="${esc(source)}">
  <input type="hidden" name="interest" value="${esc(interest)}" data-interest>
  <div class="hp" aria-hidden="true"><label>Не заповнюйте<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
  <div class="lead-form__fields">
    ${name ? `<div class="field"><label class="field__label" for="${fid('name')}">Ваше ім'я</label><input class="field__input" id="${fid('name')}" name="name" type="text" autocomplete="given-name" placeholder="Як до вас звертатися?"></div>` : ''}
    <div class="field"><label class="field__label" for="${fid('phone')}">Телефон <span aria-hidden="true">*</span></label><input class="field__input" id="${fid('phone')}" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required aria-describedby="${fid('err')}"><p class="field__error" id="${fid('err')}" role="alert"></p></div>
  </div>
  ${messenger ? `<fieldset class="chips"><legend class="field__label">Куди надіслати розрахунок?</legend>
    <label class="chip"><input type="radio" name="contact" value="Дзвінок" checked><span>${icon('phone')}Дзвінок</span></label>
    <label class="chip"><input type="radio" name="contact" value="Viber"><span>${icon('viber')}Viber</span></label>
    <label class="chip"><input type="radio" name="contact" value="Telegram"><span>${icon('telegram')}Telegram</span></label>
  </fieldset>` : ''}
  <button class="btn btn--primary btn--block" type="submit"><span>${button}</span>${icon('arrow')}</button>
  <p class="lead-form__note">Натискаючи кнопку, ви погоджуєтеся на обробку даних для зв'язку з вами. За цим номером закріпимо знижку −35%.</p>
</form>`;
}

// Short phone-only form for hero & promo bands
export function quickForm({ id, source, button = 'Закріпити знижку', dark = false }) {
  return `<form class="quick-form${dark ? ' quick-form--dark' : ''}" data-lead-form novalidate>
  <input type="hidden" name="source" value="${esc(source)}">
  <input type="hidden" name="interest" value="">
  <div class="hp" aria-hidden="true"><label>Не заповнюйте<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></div>
  <label class="sr-only" for="${id}-phone">Ваш телефон</label>
  <input class="field__input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required aria-describedby="${id}-err">
  <button class="btn ${dark ? 'btn--dark' : 'btn--primary'}" type="submit"><span>${button}</span>${icon('arrow')}</button>
  <p class="field__error" id="${id}-err" role="alert"></p>
</form>`;
}

function header(active) {
  const navItems = NAV.map((n) => {
    const isActive = n.key === active || (n.children && n.children.some((c) => c.key === active));
    if (!n.children) return `<li><a class="nav__link${isActive ? ' is-active' : ''}" href="${u(n.href)}"${isActive ? ' aria-current="page"' : ''}>${n.label}</a></li>`;
    return `<li class="nav__dd" data-dd>
      <button class="nav__link nav__dd-btn${isActive ? ' is-active' : ''}" type="button" aria-expanded="false" aria-controls="dd-${n.key}">${n.label}${icon('chevron', 'i i--sm')}</button>
      <div class="nav__panel" id="dd-${n.key}">
        <ul class="nav__sub">
          ${n.children.map((c) => `<li><a class="nav__sub-link${c.key === active ? ' is-active' : ''}" href="${u(c.href)}"><img src="${imgSrc(c.img, 360)}" alt="" width="56" height="56" loading="lazy"><span><b>${c.label}</b><small>${c.note}</small></span></a></li>`).join('')}
        </ul>
        <a class="nav__all" href="${u(n.href)}">Усі двері — допоможемо обрати ${icon('arrow', 'i i--sm')}</a>
      </div>
    </li>`;
  }).join('');

  return `<a class="skip" href="#main">Перейти до змісту</a>
<div class="promo-bar">
  <div class="container promo-bar__in">
    <p><span class="promo-bar__tag">−35%</span> на вікна, двері та балкони — акція діє <span data-deadline>до кінця місяця</span></p>
    <button class="promo-bar__cta" type="button" data-lead data-lead-title="Закріпіть знижку −35%" data-source="Промо-рядок">Закріпити знижку ${icon('arrow', 'i i--sm')}</button>
    <p class="promo-bar__meta">${icon('pin', 'i i--sm')} ${SITE.address} · ${icon('clock', 'i i--sm')} замірники ${SITE.measurersHours}</p>
  </div>
</div>
<header class="header" data-header>
  <div class="container header__in">
    <a class="logo" href="${u('')}" aria-label="Вікна Двері Чернівці — на головну">${mark()}<span class="logo__text"><b>Вікна Двері</b><span>Чернівці</span></span></a>
    <nav class="nav" id="site-nav" aria-label="Головне меню">
      <ul class="nav__list">${navItems}</ul>
      <div class="nav__mobile-extra">
        <a class="btn btn--primary btn--block" href="${telLink}">${icon('phone')}<span>${SITE.phoneHuman}</span></a>
        <a class="btn btn--ghost btn--block" href="${viberLink}">${icon('viber')}<span>Написати у Viber</span></a>
        <p>${SITE.address}, ${SITE.city}<br>Офіс: ${SITE.officeHours} · Замірники: ${SITE.measurersHours}</p>
      </div>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="${telLink}">${icon('phone')}<span><b>${SITE.phoneHuman}</b><small>Офіс ${SITE.officeHours}</small></span></a>
      <button class="btn btn--primary btn--sm header__cta" type="button" data-lead data-lead-title="Безкоштовний виклик замірника" data-lead-text="Залиште номер — менеджер узгодить зручний час. Замірники працюють без вихідних." data-source="Шапка: замір">Безкоштовний замір</button>
      <button class="burger" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Меню" data-burger><span></span><span></span><span></span></button>
    </div>
  </div>
</header>`;
}

function footer() {
  const y = new Date().getFullYear();
  return `<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="logo logo--light" href="${u('')}" aria-label="На головну">${mark()}<span class="logo__text"><b>Вікна Двері</b><span>Чернівці</span></span></a>
        <p>Металопластикові вікна, двері та засклення балконів у Чернівцях і області. «Народний бренд» — 1 місце в номінації «Магазин вікон і дверей».</p>
        <div class="footer__social">
          <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
          <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${viberLink}" aria-label="Viber">${icon('viber')}</a>
        </div>
      </div>
      <nav class="footer__col" aria-label="Продукція">
        <p class="footer__title">Продукція</p>
        <ul>
          <li><a href="${u('vikna/')}">Металопластикові вікна</a></li>
          <li><a href="${u('dveri-metaloplastykovi/')}">Металопластикові двері</a></li>
          <li><a href="${u('dveri-vhidni-bronovani/')}">Броньовані двері</a></li>
          <li><a href="${u('dveri-mizhkimnatni-chernivtsi/')}">Міжкімнатні двері</a></li>
          <li><a href="${u('balkon-chernivtsi/')}">Засклення балконів</a></li>
          <li><a href="${u('facede/')}">Алюмінієві фасади</a></li>
        </ul>
      </nav>
      <nav class="footer__col" aria-label="Компанія">
        <p class="footer__title">Компанія</p>
        <ul>
          <li><a href="${u('pro-nas/')}">Про нас</a></li>
          <li><a href="${u('pro-nas/')}#vidguky">Відгуки</a></li>
          <li><a href="${u('kontakty/')}">Контакти</a></li>
          <li><a href="${u('umovy/')}">Умови та правила замовлення</a></li>
        </ul>
      </nav>
      <div class="footer__col footer__contacts">
        <p class="footer__title">Контакти</p>
        <a class="footer__phone" href="${telLink}">${SITE.phoneHuman}</a>
        <a href="mailto:${SITE.email}">${SITE.email}</a>
        <p>${SITE.address}, м. ${SITE.city}</p>
        <p>Офіс: ${SITE.officeHours}<br>Замірники: ${SITE.measurersHours}</p>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© ${y} Вікна Двері Чернівці · ${SITE.legal.fop}</p>
      <a href="${u('umovy/')}">Умови та правила замовлення</a>
    </div>
  </div>
</footer>
<div class="mbar" aria-label="Швидкий зв'язок">
  <a class="mbar__btn" href="${telLink}">${icon('phone')}<span>Дзвінок</span></a>
  <a class="mbar__btn" href="${viberLink}">${icon('viber')}<span>Viber</span></a>
  <button class="mbar__btn mbar__btn--main" type="button" data-lead data-source="Мобільна панель">${icon('calc')}<span>Розрахувати ціну</span></button>
</div>`;
}

function modals() {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-title">
  <div class="modal__box">
    <button class="modal__close" type="button" data-close aria-label="Закрити">${icon('close')}</button>
    <aside class="modal__aside">
      <div class="modal__ctx" data-lead-ctx hidden><img alt="" width="400" height="400" data-lead-img><span data-lead-ctx-text></span></div>
      <p class="modal__aside-title">Що ви отримаєте</p>
      <ul class="ticks">
        <li>${icon('check')}Розрахунок вартості — дзвінком, у Viber чи Telegram</li>
        <li>${icon('check')}Знижку −35%, закріплену за вашим номером</li>
        <li>${icon('check')}Безкоштовний замір у зручний час</li>
        <li>${icon('check')}Гарантію до 15 років</li>
      </ul>
    </aside>
    <div class="modal__main">
      <p class="kicker"><span class="kicker__pane" aria-hidden="true"></span>Безкоштовна консультація</p>
      <h2 class="modal__title" id="lead-title" data-lead-title-el>Дізнайтеся ціну зі знижкою −35%</h2>
      <p class="modal__text" data-lead-text-el>Залиште номер — менеджер відповість на запитання і допоможе підібрати рішення під ваш бюджет.</p>
      ${leadForm({ id: 'modal', source: 'Модальне вікно' })}
    </div>
  </div>
</dialog>
<dialog class="lightbox" id="lightbox" aria-label="Перегляд фото">
  <button class="lightbox__close" type="button" data-close aria-label="Закрити">${icon('close')}</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Попереднє фото">${icon('arrow')}</button>
  <figure class="lightbox__fig"><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Наступне фото">${icon('arrow')}</button>
</dialog>
<template id="tpl-success">
  <div class="success" role="status">
    <div class="success__icon">${icon('check')}</div>
    <p class="success__title">Дякуємо! Заявку прийнято</p>
    <p>Менеджер зв'яжеться з вами найближчим часом. Знижку −35% закріплено за вашим номером.</p>
    <p class="success__meta">Офіс працює ${SITE.officeHours}. Термінове питання? <a href="${telLink}">${SITE.phoneHuman}</a></p>
  </div>
</template>`;
}

export const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: SITE.name,
  url: SITE.url + '/',
  logo: SITE.url + '/assets/logo.svg',
  image: SITE.url + '/assets/img/og.jpg',
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '₴₴',
  address: { '@type': 'PostalAddress', streetAddress: SITE.address, addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: 'UA' },
  areaServed: [SITE.city, SITE.region],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }],
  sameAs: [SITE.facebook, SITE.instagram],
});

export function page({ path, title, description, active, body, jsonld = [], noindex = false, minimal = false, crumbs = null, ogImage = null }) {
  const canonical = SITE.url + '/' + path.replace(/\/$/, '');
  const ld = [localBusiness(), ...jsonld];
  if (crumbs) {
    ld.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Головна', path: '' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE.url + '/' + (c.path || '').replace(/\/$/, '') })),
    });
  }
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#EA7D23">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/${ogImage || 'og.jpg'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset('apple-touch-icon.png')}">
<link rel="preload" href="${asset('fonts/montserrat-cyr.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/onest-cyr.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/main.css')}">
<script>document.documentElement.classList.add('js')</script>
<script defer src="${asset('js/main.js')}"></script>
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body${minimal ? ' class="is-minimal"' : ''}>
${SPRITE}
${minimal ? minimalHeader() : header(active)}
<main id="main">
${crumbs ? breadcrumbs(crumbs) : ''}
${body}
</main>
${minimal ? minimalFooter() : footer()}
${modals()}
</body>
</html>`;
}

function breadcrumbs(crumbs) {
  const all = [{ name: 'Головна', path: '' }, ...crumbs];
  return `<nav class="crumbs container" aria-label="Хлібні крихти"><ol>${all.map((c, i) => i === all.length - 1
    ? `<li aria-current="page">${c.name}</li>`
    : `<li><a href="${u(c.path)}">${c.name}</a></li>`).join('')}</ol></nav>`;
}

function minimalHeader() {
  return `<a class="skip" href="#main">Перейти до змісту</a>
<header class="header header--minimal">
  <div class="container header__in">
    <a class="logo" href="${u('')}" aria-label="Вікна Двері Чернівці — на головну">${mark()}<span class="logo__text"><b>Вікна Двері</b><span>Чернівці</span></span></a>
    <a class="header__phone header__phone--always" href="${telLink}">${icon('phone')}<span><b>${SITE.phoneHuman}</b><small>Офіс ${SITE.officeHours}</small></span></a>
  </div>
</header>`;
}

function minimalFooter() {
  return `<footer class="footer footer--minimal"><div class="container footer__bottom">
  <p>© ${new Date().getFullYear()} Вікна Двері Чернівці · ${SITE.address}, м. ${SITE.city}</p>
  <a href="${u('')}">Перейти на головну сторінку</a>
</div></footer>
<div class="mbar" aria-label="Швидкий зв'язок">
  <a class="mbar__btn" href="${telLink}">${icon('phone')}<span>Дзвінок</span></a>
  <a class="mbar__btn" href="${viberLink}">${icon('viber')}<span>Viber</span></a>
  <button class="mbar__btn mbar__btn--main" type="button" data-lead data-source="Мобільна панель (квіз)">${icon('calc')}<span>Консультація</span></button>
</div>`;
}
