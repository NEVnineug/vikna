import { SITE, ADVANTAGES, BALCONY_VARIANTS, STATS, PROFILES, telLink, viberLink } from '../lib/data.mjs';
import { u, img, imgSrc, icon, kicker, esc } from '../lib/html.mjs';
import { leadForm } from '../lib/layout.mjs';
import { head, btn, callBtn, pageHero, trust, process, videos, services, consult, gallery, pillars, catalogBand, quiz, Q, leadAttrs, brands } from '../lib/blocks.mjs';
import { chooser } from './dveri.mjs';

/* ---------------- Balcony ---------------- */
const balkon = {
  path: 'balkon-chernivtsi/',
  active: 'balkon',
  crumbs: [{ name: 'Засклення балконів', path: 'balkon-chernivtsi/' }],
  title: 'Засклення балконів у Чернівцях зі знижкою −35% | Вікна Двері Чернівці',
  description: 'Засклення балконів у Чернівцях та області: професійні бригади з досвідом від 10 років, гарантія до 15 років, безкоштовні заміри. Каталог понад 50 варіантів засклення.',
  body: () => `
${pageHero({
    eyebrow: 'Встигніть отримати знижку до кінця місяця',
    title: 'Засклення балконів у Чернівцях <span class="hl">зі знижкою <span class="nw">−35%</span></span>',
    lead: 'Усі проєкти унікальні та адаптовані під замовника, його потреби й конкретні умови проживання.',
    bullets: ['Професійні бригади — досвід від 10 років', 'Найбільша в Чернівцях гарантія — до 15 років', 'Безкоштовні заміри'],
    primary: btn('Дізнатися вартість', { lead: { title: 'Дізнайтеся вартість засклення балкона', text: 'Залиште контакти, щоб дізнатися ціну та забронювати знижку −35%.', source: 'Балкони: перший екран', interest: 'Засклення балкона' } }),
    secondary: btn('Каталог балконів', { cls: 'btn--ghost', ic: 'catalog', lead: { title: 'Отримайте повний каталог балконів', text: 'Надішлемо каталог — понад 50 варіантів засклення — у Viber або Telegram.', source: 'Балкони: каталог', interest: 'Каталог балконів' } }),
    image: 'hero-balkon', imageAlt: 'Засклений балкон у Чернівцях',
  })}

<section class="section" id="vydy">
  <div class="container">
    ${head({ num: '01', kick: 'Види засклення', title: 'Оберіть варіант засклення', lead: 'Натисніть на варіант — розрахуємо ціну та забронюємо знижку −35% на всі варіанти засклення.' })}
    <ul class="models__grid" data-reveal>
      ${BALCONY_VARIANTS.map(([n, hit]) => `<li class="model${hit ? ' model--hit' : ''}"><button class="model__btn" type="button" ${leadAttrs({ title: `Варіант засклення №${n}`, text: 'Ви обрали чудовий варіант! Залиште контакти, щоб дізнатися ціну та забронювати знижку −35%.', source: 'Балкони: варіанти', interest: `Засклення балкона, варіант №${n}`, image: `balkon-v${n}` })}>
        <span class="model__media">${img(`balkon-v${n}`, `Засклення балкона — варіант №${n}`, { sizes: '(min-width: 1200px) 290px, 46vw' })}</span>
        ${hit ? `<span class="model__badge">${icon('award', 'i i--sm')}Популярний варіант</span>` : ''}
        <span class="model__meta"><span class="model__name">Варіант №${n}</span><span class="model__cta">Дізнатися ціну ${icon('arrow', 'i i--sm')}</span></span>
      </button></li>`).join('')}
    </ul>
  </div>
</section>

${catalogBand({ count: 'понад 50 варіантів засклення', category: 'Балкони', img: 'balkon-catalog' })}

${pillars({ num: '02', title: 'Переваги наших балконів', items: ADVANTAGES({ design: 'усе це дозволяє зробити ваш балкон індивідуальним', deliver: 'матеріали', serve: 'Балкони нашої компанії' }) })}

${gallery({ num: '03', names: ['balkon-work-1', 'balkon-work-2', 'balkon-work-3', 'balkon-work-4', 'balkon-adv'], alt: 'Засклені балкони — наші роботи', lead: 'Понад 14 750 задоволених клієнтів за час нашої роботи.' })}

${trust({ num: '04' })}
${process({ num: '05', thing: 'балкон', source: 'Балкони: як замовити' })}
${videos({ ids: ['R8zbrOZai2U'], id: 'vidguk' })}
${consult({ title: 'Вам потрібна допомога?', text: 'Наші менеджери вам допоможуть! Залиште номер і отримайте безкоштовну консультацію.', source: 'Балкони: фінальна форма', interest: 'Засклення балкона' })}
`,
};

/* ---------------- Facade ---------------- */
const facadeCta = (src) => `<div class="btn-row">${btn('Записатися на замір', { lead: { title: 'Запис на замір', text: 'Менеджер зв\'яжеться з вами для уточнення всіх питань та консультації.', source: src, interest: 'Алюмінієва фасадна система: замір' } })}${btn('Безкоштовна консультація', { cls: 'btn--ghost', ic: 'phone', lead: { title: 'Безкоштовна консультація', text: 'Допоможемо з вибором! Відповімо на запитання, допоможемо обрати правильне рішення та зорієнтуємо по ціні.', source: src, interest: 'Алюмінієві конструкції: консультація' } })}</div>`;

const system = (code, title, texts, imgs, src) => `<article class="system" data-reveal>
  <div class="system__media">${imgs.map((n, i) => `<button class="system__shot" type="button" data-lightbox="sys-${code || 'x'}" data-src="${imgSrc(n)}" data-caption="${esc(title)}">${img(n, title, { sizes: i === 0 ? '(min-width: 1000px) 45vw, 100vw' : '(min-width: 1000px) 22vw, 50vw' })}</button>`).join('')}</div>
  <div>
    ${code ? `<p class="system__code">${code}</p>` : ''}
    <h2 class="h2">${title}</h2>
    ${texts.map((t) => `<p>${t}</p>`).join('')}
    ${facadeCta(src)}
  </div>
</article>`;

const facade = {
  path: 'facede/',
  active: 'facade',
  crumbs: [{ name: 'Алюмінієві фасади', path: 'facede/' }],
  title: 'Алюмінієве скління фасадів, вікна та двері з алюмінію | Вікна Двері Чернівці',
  description: 'Алюмінієві фасадні системи ALT F50 та ALT F50 SG, структурне скління, зимові сади, світлопрозорі покрівлі та складні просторові конструкції. Безкоштовна консультація та замір.',
  body: () => `
${pageHero({
    eyebrow: 'Алюмінієві конструкції в наявності',
    title: 'Алюмінієве скління фасадів. <span class="hl">Вікна і двері з алюмінію</span>',
    lead: 'Оздоблення зимових садів, прибудов, багатоповерхівок промислового та житлового призначення.',
    bullets: ['Відповідність вітчизняним і європейським нормам', 'Якість виготовлення і монтажу підтверджена сертифікатами ISO', 'Безкоштовна консультація та замір'],
    primary: btn('Записатися на замір', { lead: { title: 'Запис на замір', text: 'Менеджер зв\'яжеться з вами для уточнення всіх питань та консультації.', source: 'Фасади: перший екран', interest: 'Алюмінієві фасади: замір' } }),
    secondary: btn('Безкоштовна консультація', { cls: 'btn--ghost', ic: 'phone', lead: { title: 'Безкоштовна консультація', text: 'Відповімо на запитання, допоможемо обрати правильне рішення та зорієнтуємо по ціні.', source: 'Фасади: перший екран', interest: 'Алюмінієві фасади: консультація' } }),
    image: 'hero-facade', imageAlt: 'Скляний алюмінієвий фасад офісної будівлі', badge: false,
  })}
<section class="section">
  <div class="container">
    ${head({ num: '01', kick: 'Алюмінієві фасадні системи', title: 'Рішення для будівель будь-якої складності' })}
    <div class="systems">
      ${system('ALT F50', 'Система стійко-ригельного фасаду', ['Стійко-ригельна фасадна система ALT F50 призначена для виготовлення огороджувальних світлопрозорих конструкцій різної складності: навісних стінових конструкцій будинків, похилих світлопрозорих покриттів, ліхтарів, зимових садів тощо.'], ['facade-sys-1', 'f50', 'facade-sys-2'], 'Фасади: ALT F50')}
      ${system('ALT F50 SG', 'Структурне скління', ['Система структурного скління призначена для виготовлення світлопрозорих фасадів без видимого кріплення склопакетів. Фіксація заповнення відбувається з торця.', 'У простір між склопакетами встановлюються термоізолюючі матеріали, а зовні шов закладається силіконовим герметиком або ущільнювачем.'], ['facade-sys-4', 'f50sg', 'facade-sys-5'], 'Фасади: ALT F50 SG')}
      ${system('', 'Складні просторові конструкції', ['Виготовляємо світлопрозорі конструкції різної конфігурації: односхилі та двосхилі дахи, куполи, арочні склепіння, піраміди складної геометрії. Світлопрозорі покрівлі та зенітні ліхтарі надають будівлям ефектного, неповторного вигляду і водночас захищають від несприятливих погодних умов.', 'Унікальні конструкції сухарних профілів (запатентоване рішення) дозволяють реалізувати різні переходи й варіанти примикання фасадних конструкцій до елементів будинку.'], ['facade-sys-8', 'spatial', 'facade-sys-9'], 'Фасади: просторові конструкції')}
    </div>
  </div>
</section>
<section class="section section--ink">
  <div class="container">
    ${head({ num: '02', kick: 'Чому обирають нас', title: 'Фасади, що відповідають європейським стандартам', lead: 'Алюмінієві фасадні системи нашої компанії відповідають вітчизняним і європейським нормам. Якість виготовлення і монтажу підтверджено сертифікатами ISO — вони міцні, довговічні та стійкі до температурних і погодних коливань.' })}
    <div class="feats" data-reveal>
      ${[['thermo', 'Високі показники енергоефективності'], ['sound', 'Високі показники звукоізоляції'], ['static', 'Відмінні статичні характеристики'], ['diamond', 'Міцність і витривалість']].map(([i, t]) => `<div class="feat">${icon(i)}<b>${t}</b></div>`).join('')}
    </div>
  </div>
</section>
${gallery({ num: '03', names: [1, 2, 3, 4, 5, 6, 8].map((i) => `facade-work-${i}`), alt: 'Алюмінієві фасади — наші роботи', title: 'Наші виконані роботи', lead: 'Алюмінієві фасади, вітрини та світлопрозорі конструкції.' })}
${consult({ title: 'Безкоштовна консультація', text: 'Допоможемо з вибором! Із задоволенням відповімо на ваші запитання, допоможемо обрати правильне рішення та зорієнтуємо по ціні.', source: 'Фасади: фінальна форма', interest: 'Алюмінієві конструкції' })}
`,
};

/* ---------------- About ---------------- */
const about = {
  path: 'pro-nas/',
  active: 'about',
  crumbs: [{ name: 'Про нас', path: 'pro-nas/' }],
  title: 'Про компанію «Вікна Двері Чернівці» — 18 років на ринку, «Народний бренд»',
  description: '«Вікна Двері Чернівці» — 18 років на ринку України, понад 14 750 задоволених клієнтів, 1 місце в номінації «Магазин вікон і дверей» премії «Народний бренд». Відео-відгуки, сертифікати, офіс у Чернівцях.',
  body: () => `
<section class="phero">
  <div class="container phero__grid">
    <div>
      <p class="phero__eyebrow"><span class="dot"></span>Про компанію</p>
      <h1 class="h1">Наша компанія — <span class="hl">народний бренд</span></h1>
      <p class="phero__lead">«Вікна Двері Чернівці» — металопластикові вікна та двері для дому та офісу в Чернівцях і області. Багато років поспіль люди довіряють і віддають перевагу саме нам.</p>
      <div class="btn-row">${btn('Отримати консультацію', { lead: { title: 'Безкоштовна консультація', source: 'Про нас: перший екран' } })}${btn('Наші контакти', { href: u('kontakty/'), cls: 'btn--ghost', ic: 'pin' })}</div>
    </div>
    <div class="phero__media"><div class="frame">${img('award-2021', 'Нагорода «Народний бренд» компанії Вікна Двері Чернівці', { eager: true, sizes: '(min-width: 1000px) 46vw, 100vw' })}</div></div>
  </div>
</section>
<section class="section" style="padding-top:clamp(24px,3vw,40px)">
  <div class="container intro">
    <div class="intro__text" data-reveal>
      ${kicker('01', 'Хто ми')}
      <h2 class="h2" style="margin-bottom:22px">Надійне рішення для тих, хто шукає якість</h2>
      <p>Ми пропонуємо металопластикові вікна та двері, вхідні броньовані й міжкімнатні двері, засклення балконів та алюмінієві конструкції. Наші вироби виготовлені з сучасного ПВХ і прослужать вам довгі роки.</p>
      <p>Ми гарантуємо надійність і якість завдяки багаторічному досвіду, професійному встановленню та позитивним відгукам наших клієнтів. Ми — офіційний представник VEKA та REHAU і працюємо з профілями SALAMANDER, RAYNARS, ALUMIL, HOFFMANN, STEKO, WDS.</p>
      <p>Замовлення приймаємо на сайті, телефоном або в офісі на вул. Богдана Хмельницького, 2. Доставляємо по всій Україні та за кордон.</p>
    </div>
    <div class="facts-grid" data-reveal>
      ${STATS.map((s) => `<div><b>${s.value}${s.unit ? ` <small style="font-size:.5em">${s.unit}</small>` : ''}</b><span>${s.label}</span></div>`).join('')}
    </div>
  </div>
</section>
${brands({ list: PROFILES })}
${trust({ num: '02' })}
${videos({ num: '03' })}
${process({ num: '04', source: 'Про нас: як замовити' })}
${pillars({ num: '05', kick: 'Наші принципи', title: 'Чому «Вікна Двері Чернівці» — найкращий вибір', items: [
    { icon: 'shield', title: 'Надійність і гарантія', text: 'Надійні металопластикові конструкції та гарантія на вироби й монтаж.' },
    { icon: 'ruler', title: 'Професійне встановлення', text: 'Швидке та професійне встановлення в Чернівцях та області. Безкоштовний замір у зручний для вас час.' },
    { icon: 'design', title: 'Індивідуальний підхід', text: 'Консультації та підбір оптимальних рішень для дому й офісу, швидке оформлення замовлення.' },
  ] })}
${consult({ source: 'Про нас: фінальна форма' })}
`,
};

/* ---------------- Contacts ---------------- */
const contacts = {
  path: 'kontakty/',
  active: 'contacts',
  crumbs: [{ name: 'Контакти', path: 'kontakty/' }],
  title: 'Контакти — офіс «Вікна Двері Чернівці», вул. Богдана Хмельницького, 2',
  description: 'Офіс «Вікна Двері Чернівці»: м. Чернівці, вул. Богдана Хмельницького, 2. Телефон +38 (050) 388-41-13, офіс Пн–Пт 09:00–18:00, замірники працюють без вихідних.',
  body: () => `
<section class="phero" style="padding-bottom:clamp(32px,4vw,48px)">
  <div class="container">
    <p class="phero__eyebrow"><span class="dot"></span>Ми на зв'язку</p>
    <h1 class="h1">Контакти</h1>
    <p class="phero__lead">Подзвоніть, напишіть у Viber або завітайте в офіс у центрі Чернівців — допоможемо підібрати вікна чи двері під ваш бюджет.</p>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container contacts">
    <div class="contact-card" data-reveal>
      <div class="contact-card__row"><span>Телефон</span><a class="big" href="${telLink}">${SITE.phoneHuman}</a></div>
      <div class="contact-card__row"><span>Адреса офісу</span><p>${SITE.address}, м. ${SITE.city}</p></div>
      <div class="contact-card__row"><span>Графік роботи</span><p>Офіс: ${SITE.officeHours}<br>Замірники: ${SITE.measurersHours}</p></div>
      <div class="contact-card__row"><span>Пошта</span><a href="mailto:${SITE.email}">${SITE.email}</a></div>
      <div class="btn-row">
        <a class="btn btn--primary" href="${telLink}">${icon('phone')}<span>Подзвонити</span></a>
        <a class="btn btn--ghost-light btn--ghost" href="${viberLink}" style="color:#fff">${icon('viber')}<span>Viber</span></a>
      </div>
      <div class="footer__social">
        <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
        <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
      </div>
    </div>
    <div class="map" data-reveal>
      <div class="map__ph">
        ${img('office-street', 'Вхід в офіс на вул. Богдана Хмельницького, 2', { sizes: '(min-width: 1000px) 55vw, 100vw' })}
        <div>
          <p class="h3">Як нас знайти</p>
          <button class="btn btn--primary" type="button" data-map="${esc(SITE.mapsEmbed)}">${icon('pin')}<span>Показати карту</span></button>
          <a class="link-arrow" style="color:#fff" href="${SITE.mapsLink}" target="_blank" rel="noopener">Відкрити в Google Maps ${icon('arrow', 'i i--sm')}</a>
        </div>
      </div>
    </div>
  </div>
</section>
${gallery({ names: ['office-front', 'office-door', 'office-street'], alt: 'Офіс «Вікна Двері Чернівці»', title: 'Завітайте в наш офіс', lead: 'Україна, м. Чернівці, вул. Богдана Хмельницького, 2.', id: 'ofis' })}
${consult({ title: 'У вас є запитання?', text: 'Залиште номер — і ми допоможемо!', source: 'Контакти: форма' })}
`,
};

/* ---------------- Terms ---------------- */
const terms = {
  path: 'umovy/',
  active: '',
  crumbs: [{ name: 'Умови та правила замовлення', path: 'umovy/' }],
  title: 'Умови та правила замовлення | Вікна Двері Чернівці',
  description: 'Умови та правила замовлення: оплата, доставка по Чернівцях, області та Україні, терміни виконання, повернення коштів і контактна інформація.',
  body: () => `
<section class="section" style="padding-top:clamp(28px,4vw,56px)">
  <div class="container prose">
    <h1 class="h1" style="font-size:clamp(2rem,1.4rem+2.4vw,3.2rem)">Умови та правила замовлення</h1>
    <h2>Замовлення та оплата</h2>
    <p>Замовлення приймаються через сайт або за телефоном.</p>
    <p><b>Оплата:</b> готівка, банківська картка, онлайн через WayForPay.</p>
    <h2>Доставка та терміни</h2>
    <p><b>Доставка:</b> по м. Чернівці та області — 1–3 дні, по Україні — Нова Пошта.</p>
    <p><b>Термін виконання замовлення:</b> 30 робочих днів.</p>
    <h2>Повернення коштів</h2>
    <p>Індивідуальні замовлення поверненню не підлягають.</p>
    <h2>Контактна інформація</h2>
    <dl>
      <dt>Продавець</dt><dd>${SITE.legal.fop}</dd>
      <dt>ІПН</dt><dd>${SITE.legal.ipn}</dd>
      <dt>Адреса</dt><dd>м. ${SITE.city}, ${SITE.address}</dd>
      <dt>Телефон</dt><dd><a href="${telLink}">${SITE.phoneHuman}</a></dd>
      <dt>Email</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd>
    </dl>
  </div>
</section>`,
};

/* ---------------- Quiz landings (ad traffic) ---------------- */
const qland = ({ path, title, description, h1, kick, lead, quizHtml }) => ({
  path, title, description, minimal: true, noindex: true,
  body: () => `<section class="qland">
  <div class="container">
    <div class="qland__head">
      <p class="phero__eyebrow"><span class="dot"></span>${kick}</p>
      <h1 class="h1">${h1}</h1>
      <p class="lead">${lead}</p>
      <ul class="qland__trust">
        <li>${icon('award', 'i i--sm')}«Народний бренд» — 1 місце</li>
        <li>${icon('shield', 'i i--sm')}Гарантія до 15 років</li>
        <li>${icon('ruler', 'i i--sm')}Безкоштовний замір</li>
        <li>${icon('check', 'i i--sm')}14 750+ задоволених клієнтів</li>
      </ul>
    </div>
    ${quizHtml()}
  </div>
</section>
${trust()}
${process({ source: kick })}`,
});

const quizPages = [
  qland({
    path: 'vikna-quiz/', title: 'Купити металопластикові вікна в Чернівцях — індивідуальний підбір', description: 'Пройдіть короткий підбір металопластикових вікон: дізнайтеся точні ціни, отримайте консультацію та знижку −35%.',
    kick: 'Купити металопластикові вікна в Чернівцях та області', h1: 'Індивідуальний підбір — <span class="hl">найкраще рішення саме для вас</span>',
    lead: 'Підберемо найкращі варіанти металопластикових вікон з урахуванням бюджету та всіх побажань. Ви дізнаєтеся точні ціни, отримаєте консультацію і знижку −35%.',
    quizHtml: () => quiz({ id: 'q-vikna', title: 'Розрахунок вартості вікон', steps: [{ ...Q.placeWin, options: [{ label: 'Будинок', img: 'q-house' }, { label: 'Квартира', img: 'q-flat' }, { label: 'Комерційне приміщення', img: 'q-office' }, { label: 'Інше' }] }, Q.typeWin, Q.colorWin], source: 'Квіз-лендинг: вікна', interest: 'Підбір вікон', finalNote: 'Менеджер запропонує найкращі моделі вікон з огляду на ваші відповіді. За цим номером закріпимо знижку −35%.' }),
  }),
  qland({
    path: 'quiz-metaloplast-dveri/', title: 'Купити металопластикові двері в Чернівцях — підбір за хвилину', description: 'Пройдіть короткий підбір металопластикових дверей: отримайте каталог, розрахунок вартості та знижку −35%.',
    kick: 'Купити металопластикові двері в Чернівцях та області', h1: 'Ми знаємо, як знайти <span class="hl">ваш ідеальний варіант</span>',
    lead: 'Підберемо найкращі варіанти металопластикових дверей з урахуванням бюджету та всіх побажань. Ви дізнаєтеся точні ціни, отримаєте консультацію і знижку −35%.',
    quizHtml: () => quiz({ id: 'q-mp', title: 'Розрахунок вартості металопластикових дверей', steps: [Q.placeDoor5, Q.colorDoor, Q.typeDoor, Q.sizeDoor], source: 'Квіз-лендинг: металопластикові двері', interest: 'Підбір металопластикових дверей', finalNote: 'Менеджер зв\'яжеться з вами, надішле каталог і розрахунок вартості. За цим номером закріпимо знижку −35%.' }),
  }),
  qland({
    path: 'quiz-mizhkimnatni/', title: 'Купити міжкімнатні двері в Чернівцях — підбір за бюджетом', description: 'Пройдіть опитування — підберемо міжкімнатні двері під ваш бюджет, надішлемо каталог і закріпимо знижку −35%.',
    kick: 'Купити міжкімнатні двері в Чернівцях та області', h1: 'Оберіть те, що підходить вам <span class="hl">і вашому бюджету</span>',
    lead: 'Просто пройдіть опитування. Запропонуємо найкращі варіанти міжкімнатних дверей з урахуванням бюджету та побажань, надішлемо каталог і закріпимо за вами знижку −35%.',
    quizHtml: () => quiz({ id: 'q-mz', title: 'Розрахунок вартості міжкімнатних дверей', steps: [Q.typeInt, Q.countDoor, Q.sizeDoor], source: 'Квіз-лендинг: міжкімнатні двері', interest: 'Підбір міжкімнатних дверей', finalNote: 'Менеджер зв\'яжеться з вами, надішле каталог і розрахунок вартості. За цим номером закріпимо знижку −35%.' }),
  }),
  {
    path: 'dveri-quiz/', minimal: true, noindex: true, title: 'Купити двері в Чернівцях — підбір під ваш бюджет', description: 'Пройдіть коротке опитування — підберемо металопластикові або міжкімнатні двері під ваш бюджет.',
    body: () => `<section class="qland"><div class="container">
      <div class="qland__head">
        <p class="phero__eyebrow"><span class="dot"></span>Купити двері в Чернівцях та області</p>
        <h1 class="h1">Пройдіть коротке опитування — <span class="hl">підберемо найкращий варіант</span></h1>
        <p class="lead">Ціна дверей залежить від виду, кольору та розміру. Підберемо найкращі варіанти дверей з урахуванням усіх ваших побажань. Які двері вас цікавлять?</p>
      </div>
      ${chooser()}
    </div></section>${trust()}${process({ source: 'Квіз-лендинг: двері' })}`,
  },
];

/* ---------------- Legacy duplicate URL → redirect ---------------- */
const redirect = {
  path: 'dveri-metaloplasykovi-chernivtsi/',
  raw: () => `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Металопластикові двері — Вікна Двері Чернівці</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}/dveri-metaloplastykovi"><meta http-equiv="refresh" content="0; url=../dveri-metaloplastykovi/"><script>location.replace('../dveri-metaloplastykovi/'+location.search+location.hash)</script></head><body><p><a href="../dveri-metaloplastykovi/">Металопластикові двері</a></p></body></html>`,
};

/* ---------------- 404 ---------------- */
const notFound = {
  path: '', file: '404.html', root: '/', noindex: true, title: 'Сторінку не знайдено | Вікна Двері Чернівці', description: 'Сторінку не знайдено.',
  body: () => `<section class="nf"><div class="container">
    <p class="display">404</p>
    <h1 class="h2" style="margin:16px 0">Такої сторінки немає</h1>
    <p class="lead" style="margin:0 auto 28px">Можливо, її перенесли. Оберіть розділ або зателефонуйте нам — допоможемо.</p>
    <div class="btn-row" style="justify-content:center">${btn('На головну', { href: '/' })}${callBtn()}</div>
  </div></section>`,
};

export default [balkon, facade, about, contacts, terms, ...quizPages, redirect, notFound];
