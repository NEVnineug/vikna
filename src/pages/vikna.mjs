import { WINDOW_PROFILES, LAMINATION, ADVANTAGES, WINDOW_BENEFITS } from '../lib/data.mjs';
import { img, imgSrc, icon, money } from '../lib/html.mjs';
import { head, btn, callBtn, pageHero, trust, process, videos, services, consult, gallery, pillars, accordion, ul, priceTable, quiz, quizSection, leadAttrs, Q, brands } from '../lib/blocks.mjs';

const profile = (p) => `<article class="profile" data-reveal id="${p.id}">
  <div class="profile__media">
    <div class="profile__main">${img(p.imgs[0], `Профіль ${p.name} у розрізі`, { sizes: '(min-width: 1000px) 45vw, 100vw', attrs: 'data-main' })}</div>
    ${p.imgs.length > 1 ? `<div class="profile__thumbs" data-thumbs>${p.imgs.map((n, i) => `<button class="profile__thumb" type="button" data-full="${imgSrc(n, 900)}" aria-pressed="${i === 0}" aria-label="Фото ${i + 1}: ${p.name}">${img(n, '', { sizes: '64px' })}</button>`).join('')}</div>` : ''}
  </div>
  <div class="profile__body">
    <div class="profile__top"><span class="profile__origin">${p.origin === 'Україна' ? 'Українські вікна' : 'Німецькі вікна'}</span>${p.hit ? '<span class="profile__hit">Хіт продажів</span>' : ''}</div>
    <h3 class="profile__name">${p.name}</h3>
    <p>${p.text}</p>
    <div class="profile__price"><b>від ${money(p.from)} грн</b><s>${money(p.old)} грн</s></div>
    ${btn(`Порахувати ціну на ${p.name}`, { lead: { title: `Порахувати ціну на вікна ${p.name}`, text: 'Залиште контакти, щоб дізнатися ціну та забронювати знижку −35%.', source: 'Вікна: профілі', interest: `Вікна ${p.name}`, image: p.imgs[0] } })}
  </div>
</article>`;

export default {
  path: 'vikna/',
  active: 'vikna',
  crumbs: [{ name: 'Металопластикові вікна', path: 'vikna/' }],
  title: 'Металопластикові вікна в Чернівцях — REHAU, VEKA, WDS зі знижкою −35%',
  description: 'Металопластикові вікна REHAU, VEKA, WDS у Чернівцях та області. Офіційний представник VEKA та REHAU, гарантія до 15 років, безкоштовні заміри, 12 кольорів ламінації. Знижка −35% до кінця місяця.',
  body: () => `
${pageHero({
    eyebrow: 'Акція діє до кінця місяця',
    title: 'Металопластикові вікна в Чернівцях <span class="hl">зі знижкою <span class="nw">−35%</span></span>',
    lead: 'Обирайте з кращих вікон світу — німецьких REHAU і VEKA та українських WDS. Встигніть отримати знижку до кінця місяця.',
    bullets: ['Офіційний представник VEKA та REHAU', 'Найбільша в Чернівцях гарантія — до 15 років', 'Безкоштовні заміри — замірники працюють без вихідних'],
    primary: btn('Розрахувати вартість', { href: '#rozrahunok', ic: 'calc' }),
    secondary: btn('Отримати знижку', { cls: 'btn--ghost', lead: { title: 'Отримайте знижку −35% на вікна', text: 'Залиште контакти, щоб дізнатися ціну та забронювати знижку.', source: 'Вікна: перший екран', interest: 'Металопластикові вікна' } }),
    image: 'hero-vikna', imageAlt: 'Профілі металопластикових вікон REHAU, VEKA, WDS',
  })}

${brands({ list: ['REHAU', 'VEKA', 'WDS', 'SALAMANDER', 'STEKO', 'ALUMIL', 'HOFFMANN', 'RAYNARS'], title: 'Виробники, з якими ми працюємо' })}

<section class="section" id="profili">
  <div class="container">
    ${head({ num: '01', kick: 'Наші вікна', title: 'Оберіть профіль під свій бюджет', lead: 'Від доступних українських WDS до преміальних німецьких REHAU — для кожного профілю розрахуємо точну ціну з монтажем.' })}
    <div class="profiles">${WINDOW_PROFILES.map(profile).join('')}</div>
  </div>
</section>

<section class="section section--paper" id="tsiny">
  <div class="container">
    ${head({ num: '02', kick: 'Ціни', title: 'Скільки коштують вікна', lead: 'Орієнтовна вартість за типом конструкції. Точну ціну з доставкою та монтажем розрахує замірник безкоштовно.', action: btn('Отримати точну ціну', { cls: 'btn--dark', lead: { title: 'Точний розрахунок вартості вікон', source: 'Вікна: ціни', interest: 'Розрахунок вікон' } }) })}
    ${priceTable()}
  </div>
</section>

<section class="section" id="laminatsiia">
  <div class="container">
    ${head({ num: '03', kick: 'Кольори', title: 'Вікна в кольоровій ламінації', lead: '12 популярних декорів — від класичного золотого дуба до сучасного антрациту. Оберіть колір, і ми розрахуємо точну ціну.' })}
    <div class="swatches" data-reveal>
      ${LAMINATION.map(([k, name]) => `<button class="swatch" type="button" ${leadAttrs({ title: `Вікна в ламінації «${name}»`, text: 'Залиште контакти — розрахуємо точну ціну вікон у цьому кольорі та закріпимо знижку −35%.', source: 'Вікна: ламінація', interest: `Ламінація: ${name}`, image: `lam-${k}` })}><span class="swatch__img">${img(`lam-${k}`, `Декор ламінації ${name}`, { sizes: '(min-width: 1100px) 190px, 30vw' })}</span><span class="swatch__name">${name}</span></button>`).join('')}
    </div>
  </div>
</section>

${quizSection({
    num: '04', title: 'Розрахуйте вартість вікон онлайн', lead: 'Дайте відповідь на кілька запитань — ми врахуємо доставку, монтаж і вартість вікон та надішлемо розрахунок.',
    quizHtml: quiz({ id: 'quiz-vikna', title: 'Розрахунок вартості вікон', subtitle: 'Займе менше хвилини', steps: [Q.placeWin, Q.colorWin, Q.countWin], source: 'Вікна: калькулятор', interest: 'Розрахунок вартості вікон' }),
  })}

${pillars({
    num: '05', title: 'Переваги наших вікон',
    items: ADVANTAGES({ design: 'усе це дозволяє зробити ваші вікна індивідуальними', deliver: 'вікна', serve: 'Вікна нашої компанії' }),
    extra: `<div class="benefits" data-reveal>${WINDOW_BENEFITS.map(([t, d]) => `<div class="benefit"><b>${t}</b><p>${d}</p></div>`).join('')}</div>`,
  })}

${gallery({ num: '06', names: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `vikna-work-${i}`), alt: 'Встановлені металопластикові вікна', title: 'Наші виконані роботи', lead: 'Доставимо вікна в термін і здійснимо професійний монтаж.' })}

${trust({ num: '07' })}

${process({ num: '08', source: 'Вікна: як замовити' })}

${services({ num: '09', thing: 'вікна', thingGen: 'вікон' })}

${videos({ ids: ['R8zbrOZai2U'], id: 'vidguk' })}

<section class="section">
  <div class="container knowledge">
    ${head({ kick: 'Корисно знати', title: 'Вікна та двері в Чернівцях і області', lead: 'Надійні металопластикові вікна та двері для дому, квартири, котеджу чи офісу — комфорт, тепло та безпека на багато років.' })}
    ${accordion([
      ['Чому обирають нас', ul(['Багаторічний досвід у продажу та встановленні вікон і дверей', 'Гарантія на всі конструкції та монтажні роботи', 'Індивідуальний підхід до кожного замовлення', 'Широкий вибір профілів, склопакетів і додаткових елементів', 'Консультації щодо оптимального рішення для будь-якого приміщення'])],
      ['Розміри та призначення', `<p><b>Розміри конструкцій:</b> ширина 500–2800 мм, висота 600–2600 мм.</p>${ul(['Для квартир, будинків, котеджів та офісів', 'Для кухні, спальні, вітальні, дитячої, ванної', 'Балкони, тераси, дачні будинки', 'Панорамне скління для комерційних приміщень'])}`],
      ['Особливості наших виробів', ul(['Енергозберігаючі та термостійкі', 'Протиударні та з аргоном', 'Захист від шуму та злому', 'Сонцезахисні та тоновані', 'Можливість вбудованих жалюзі та москітних сіток'])],
      ['Фурнітура для вікон і дверей', '<p>Пропонуємо ручки, петлі та замки різного рівня безпеки й підбираємо фурнітуру відповідно до потреб замовника. Особливо це важливо для квартир на перших поверхах або заміських будинків, де безпека на першому місці.</p>'],
      ['Догляд за вікнами та дверима', ul(['Протирайте рами і скло м\'якою тканиною з побутовими засобами', 'Регулярно очищуйте дренажні отвори', 'Змащуйте петлі 1–2 краплями масла', 'Обробляйте гумові ущільнювачі спеціальними засобами'])],
    ])}
  </div>
</section>

${consult({ title: 'Не знаєте, які вікна вибрати?', text: 'Наші менеджери вам допоможуть! Залиште номер і отримайте безкоштовну консультацію.', source: 'Вікна: фінальна форма', interest: 'Металопластикові вікна' })}
`,
};
