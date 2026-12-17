import { ADVANTAGES, DOOR_PARTS, MP_MODELS, BR_MODELS, MZ_MODELS, MP_CASES, BR_CASES } from '../lib/data.mjs';
import { u, img, icon } from '../lib/html.mjs';
import { head, btn, callBtn, pageHero, trust, process, videos, services, consult, gallery, pillars, models, catalogBand, cases, quiz, quizSection, Q } from '../lib/blocks.mjs';

const catalogLead = (what) => ({ title: 'Отримайте повний каталог дверей', text: `Надішлемо повний каталог ${what} у Viber або Telegram. За цим номером забронюємо знижку −35%.`, source: 'Двері: перший екран (каталог)', interest: `Каталог: ${what}` });

/* ------------------------------------------------------------------ */
const mp = {
  path: 'dveri-metaloplastykovi/',
  active: 'dveri-mp',
  crumbs: [{ name: 'Двері', path: 'dveri/' }, { name: 'Металопластикові двері', path: 'dveri-metaloplastykovi/' }],
  title: 'Металопластикові двері в Чернівцях від виробника — знижка −35%',
  description: 'Вхідні та балконні металопластикові двері від виробника в Чернівцях і області. Понад 2000 моделей, німецька фурнітура GU, гарантія до 15 років, безкоштовні заміри. Знижка −35%.',
  body: () => `
${pageHero({
    eyebrow: 'Увага! Діє акція до кінця місяця',
    title: 'Металопластикові двері від виробника <span class="hl">зі знижкою <span class="nw">−35%</span></span>',
    lead: 'Якісні металопластикові двері для будинку, квартири, балкона чи офісу в Чернівцях та області. Понад 2000 моделей.',
    bullets: ['Офіційний представник VEKA, WDS та REHAU', 'Найбільша в Чернівцях гарантія — до 15 років', 'Безкоштовні заміри'],
    primary: btn('Порахувати ціну', { href: '#rozrahunok', ic: 'calc' }),
    secondary: btn('Повний каталог дверей', { cls: 'btn--ghost', ic: 'catalog', lead: catalogLead('металопластикових дверей') }),
    image: 'hero-dveri-mp', imageAlt: 'Вхідні металопластикові двері з вітражем',
  })}

${models({ num: '01', prefix: 'mp', ...MP_MODELS, category: 'Металопластикові двері', title: 'Оберіть модель для прорахунку', lead: 'Понад 14 750 задоволених клієнтів за час нашої роботи. Натисніть на модель — і ми надішлемо ціну.', catalogCount: 'понад 2000 моделей', hitLabel: 'Хіт продажу' })}

${cases({ num: '02', list: MP_CASES, prefix: 'mp', category: 'Металопластикові двері', title: 'Бездоганна якість — подивіться наші роботи', lead: 'Реальні двері, встановлені нашими майстрами в Чернівецькій області, з усіма характеристиками.' })}

<section class="section" id="yakist">
  <div class="container">
    ${head({ num: '03', kick: 'Секрет якісних дверей', title: 'Що всередині наших дверей', lead: 'Зручність і тривалість служби дверей забезпечують якісні комплектуючі та високотехнологічне виробництво.' })}
    <div class="parts" data-reveal>
      <div class="parts__col">${DOOR_PARTS.slice(0, 3).map(part).join('')}</div>
      <div class="parts__center frame">${img('mp-adv', 'Металопластикові двері — конструкція', { sizes: '360px' })}</div>
      <div class="parts__col">${DOOR_PARTS.slice(3).map(part).join('')}</div>
    </div>
  </div>
</section>

${quizSection({
    num: '04', title: 'Онлайн-розрахунок вартості дверей', lead: 'Ми врахуємо доставку, монтаж і вартість металопластикових дверей. Відповідайте на запитання — це займе хвилину.',
    quizHtml: quiz({ id: 'quiz-mp', title: 'Розрахунок вартості металопластикових дверей', steps: [Q.placeDoor, Q.typeDoor, Q.countDoor, Q.sizeDoor], source: 'Металопластикові двері: калькулятор', interest: 'Розрахунок: металопластикові двері' }),
  })}

${pillars({ num: '05', title: 'Переваги наших дверей', items: ADVANTAGES({ design: 'усе це дозволяє зробити ваші двері індивідуальними', deliver: 'двері', serve: 'Двері нашої компанії' }) })}

${gallery({ num: '06', names: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => `mp-work-${i}`), alt: 'Встановлені металопластикові двері', lead: 'Доставимо двері в термін і здійснимо професійний монтаж.' })}

${trust({ num: '07' })}
${process({ num: '08', source: 'Металопластикові двері: як замовити' })}
${services({ num: '09', thing: 'двері', thingGen: 'дверей', gift: false })}
${videos({ ids: ['R8zbrOZai2U'], id: 'vidguk' })}
${consult({ title: 'Не знаєте, які двері вибрати?', text: 'Наші менеджери вам допоможуть! Залиште номер і отримайте безкоштовну консультацію.', source: 'Металопластикові двері: фінальна форма', interest: 'Металопластикові двері' })}
`,
};

function part([k, t, d]) {
  return `<div class="part"><span class="part__img">${img(`part-${k}`, t, { sizes: '84px' })}</span><div><b>${t}</b><p>${d}</p></div></div>`;
}

/* ------------------------------------------------------------------ */
const br = {
  path: 'dveri-vhidni-bronovani/',
  active: 'dveri-br',
  crumbs: [{ name: 'Двері', path: 'dveri/' }, { name: 'Броньовані двері', path: 'dveri-vhidni-bronovani/' }],
  title: 'Броньовані вхідні двері в Чернівцях напряму від виробника — знижка −35%',
  description: 'Вхідні броньовані двері в Чернівцях і області: великий асортимент від економ до еліт класу, нестандартні розміри, гарантія до 15 років, безкоштовні заміри. Каталог понад 1000 моделей.',
  body: () => `
${pageHero({
    eyebrow: 'Встигніть отримати знижку до кінця місяця',
    title: 'Броньовані двері напряму від виробника <span class="hl">зі знижкою <span class="nw">−35%</span></span>',
    lead: 'Вхідні броньовані двері в Чернівцях і області. Великий асортимент — від економ до еліт класу.',
    bullets: ['Виготовляємо нестандартні розміри', 'Найбільша в Чернівцях гарантія — до 15 років', 'Безкоштовні заміри'],
    primary: btn('Порахувати ціну', { lead: { title: 'Порахувати ціни на броньовані двері', text: 'Залиште контакти, щоб дізнатися ціну та забронювати знижку −35%.', source: 'Броньовані двері: перший екран', interest: 'Броньовані двері' } }),
    secondary: btn('Повний каталог дверей', { cls: 'btn--ghost', ic: 'catalog', lead: catalogLead('броньованих дверей (понад 1000 моделей)') }),
    image: 'hero-bron', imageAlt: 'Вхідні броньовані двері в інтер’єрі',
  })}

${models({ num: '01', prefix: 'br', ...BR_MODELS, category: 'Броньовані двері', title: 'Оберіть модель для прорахунку', lead: 'Понад 14 750 задоволених клієнтів за час нашої роботи. Натисніть на модель — і ми надішлемо ціну.', catalogCount: 'понад 1000 моделей' })}

${cases({ num: '02', list: BR_CASES, prefix: 'br', category: 'Броньовані двері', title: 'Бездоганна якість — подивіться наші роботи', lead: 'Броньовані двері, встановлені в Чернівцях: виробник, товщина рами та полотна, фурнітура.' })}

${pillars({ num: '03', title: 'Переваги наших дверей', items: ADVANTAGES({ design: 'усе це дозволяє зробити ваші двері індивідуальними', deliver: 'двері', serve: 'Двері нашої компанії' }) })}

${catalogBand({ count: 'понад 1000 моделей', category: 'Броньовані двері', img: 'br-adv' })}

${gallery({ num: '04', names: [1, 2, 3, 4, 5].map((i) => `br-work-${i}`), alt: 'Встановлені броньовані двері', lead: 'Доставимо двері в термін і здійснимо професійний монтаж.' })}

${trust({ num: '05' })}
${process({ num: '06', source: 'Броньовані двері: як замовити' })}
${services({ num: '07', thing: 'двері', thingGen: 'дверей', gift: false })}
${videos({ ids: ['R8zbrOZai2U'], id: 'vidguk' })}
${consult({ title: 'Не знаєте, які двері вибрати?', text: 'Наші менеджери вам допоможуть! Залиште номер і отримайте безкоштовну консультацію.', source: 'Броньовані двері: фінальна форма', interest: 'Броньовані двері' })}
`,
};

/* ------------------------------------------------------------------ */
const mz = {
  path: 'dveri-mizhkimnatni-chernivtsi/',
  active: 'dveri-mz',
  crumbs: [{ name: 'Двері', path: 'dveri/' }, { name: 'Міжкімнатні двері', path: 'dveri-mizhkimnatni-chernivtsi/' }],
  title: 'Міжкімнатні двері в Чернівцях — виготовлення, доставка, монтаж | −35%',
  description: 'Міжкімнатні двері в Чернівцях і області: прямі поставки від 4-х фабрик, ціни на 7% нижчі за ринок завдяки ексклюзивним правам. Доставка, монтаж, гарантія до 15 років. Знижка −35%.',
  body: () => `
${pageHero({
    eyebrow: 'Знижка −35% до кінця місяця',
    title: 'Міжкімнатні двері в Чернівцях: <span class="hl">виготовлення, доставка та монтаж</span>',
    lead: 'Прямі поставки від 4-х фабрик та ексклюзивні права на ряд популярних брендів.',
    bullets: ['Ціни на 7% нижчі за ринок — через ексклюзивні права', 'Найбільша в Чернівцях гарантія — до 15 років', 'Безкоштовні заміри'],
    primary: btn('Порахувати ціну', { href: '#rozrahunok', ic: 'calc' }),
    secondary: btn('Повний каталог дверей', { cls: 'btn--ghost', ic: 'catalog', lead: catalogLead('міжкімнатних дверей') }),
    image: 'hero-mizh', imageAlt: 'Міжкімнатні двері в сучасному інтер’єрі',
  })}

${models({ num: '01', prefix: 'mz', ...MZ_MODELS, category: 'Міжкімнатні двері', title: 'Оберіть модель для прорахунку', lead: 'Понад 14 750 задоволених клієнтів за час нашої роботи. Натисніть на модель — і ми надішлемо ціну.' })}

${quizSection({
    num: '02', title: 'Онлайн-розрахунок вартості дверей', lead: 'Ми врахуємо доставку, монтаж і вартість міжкімнатних дверей. Відповідайте на запитання — це займе хвилину.',
    quizHtml: quiz({ id: 'quiz-mz', title: 'Розрахунок вартості міжкімнатних дверей', steps: [Q.typeInt, Q.countDoor, Q.sizeDoor], source: 'Міжкімнатні двері: калькулятор', interest: 'Розрахунок: міжкімнатні двері' }),
  })}

${pillars({ num: '03', title: 'Переваги наших дверей', items: ADVANTAGES({ design: 'усе це дозволяє зробити ваші двері індивідуальними', deliver: 'двері', serve: 'Двері нашої компанії' }) })}

${gallery({ num: '04', names: [1, 2, 3, 4, 5, 6, 7].map((i) => `mz-work-${i}`), alt: 'Встановлені міжкімнатні двері', lead: 'Доставимо двері в термін і здійснимо професійний монтаж.' })}

${trust({ num: '05' })}
${process({ num: '06', source: 'Міжкімнатні двері: як замовити' })}
${services({ num: '07', thing: 'двері', thingGen: 'дверей', gift: false })}
${videos({ ids: ['R8zbrOZai2U'], id: 'vidguk' })}
${consult({ title: 'Не знаєте, які двері вибрати?', text: 'Наші менеджери вам допоможуть! Залиште номер і отримайте безкоштовну консультацію.', source: 'Міжкімнатні двері: фінальна форма', interest: 'Міжкімнатні двері' })}
`,
};

/* ------------------------------------------------------------------ */
const doorCard = (href, image, title, facts) => `<article class="door-card" data-reveal>
  ${img(image, title, { sizes: '(min-width: 1000px) 33vw, 100vw' })}
  <div class="door-card__body">
    <h2 class="door-card__title"><a href="${u(href)}">${title}</a></h2>
    <ul>${facts.map((f) => `<li>${f}</li>`).join('')}</ul>
    <span class="door-card__go">Дивитися моделі ${icon('arrow')}</span>
  </div>
</article>`;

export const chooser = () => `<div data-chooser>
  <div class="chooser" data-reveal>
    <button class="chooser__item" type="button" data-choose="mp" aria-pressed="true">${img('dq-mp', '', { sizes: '160px' })}<span><b>Металопластикові двері</b><span>Наприкінці онлайн-прорахунку ви дізнаєтеся точні ціни та отримаєте каталог дверей.</span></span></button>
    <button class="chooser__item" type="button" data-choose="mz" aria-pressed="false">${img('dq-mizh', '', { sizes: '160px' })}<span><b>Міжкімнатні двері</b><span>Наприкінці онлайн-прорахунку ви дізнаєтеся точні ціни та отримаєте каталог дверей.</span></span></button>
  </div>
  <div style="margin-top:24px" data-choice="mp">${quiz({ id: 'quiz-hub-mp', title: 'Розрахунок вартості металопластикових дверей', steps: [Q.placeDoor, Q.typeDoor, Q.countDoor, Q.sizeDoor], source: 'Двері: підбір (металопластикові)', interest: 'Розрахунок: металопластикові двері' })}</div>
  <div style="margin-top:24px" data-choice="mz" hidden>${quiz({ id: 'quiz-hub-mz', title: 'Розрахунок вартості міжкімнатних дверей', steps: [Q.typeInt, Q.countDoor, Q.colorInt, Q.sizeDoor], source: 'Двері: підбір (міжкімнатні)', interest: 'Розрахунок: міжкімнатні двері', finalNote: 'На цей номер ви отримаєте розрахунок вартості дверей та каталог.' })}</div>
</div>`;

const hub = {
  path: 'dveri/',
  active: 'dveri',
  crumbs: [{ name: 'Двері', path: 'dveri/' }],
  title: 'Двері в Чернівцях: металопластикові, броньовані, міжкімнатні — понад 3000 моделей',
  description: 'Вхідні металопластикові, броньовані та міжкімнатні двері в Чернівцях і області. Понад 3000 моделей, доставка і монтаж, гарантія до 15 років. Пройдіть короткий підбір і отримайте ціну зі знижкою −35%.',
  body: () => `
<section class="phero" style="padding-bottom:clamp(40px,5vw,64px)">
  <div class="container">
    <p class="phero__eyebrow"><span class="dot"></span>Понад 3000 моделей дверей</p>
    <h1 class="h1" style="max-width:980px">Двері для дому та офісу — <span class="hl">від економ до еліт класу</span></h1>
    <p class="phero__lead">Ціна дверей залежить від виду, кольору та розміру. Оберіть категорію або пройдіть коротке опитування — і ми підберемо найкращий варіант під ваш бюджет.</p>
    <div class="btn-row">${btn('Підібрати двері', { href: '#pidbir', ic: 'arrow' })}${callBtn()}</div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="container doors">
    ${doorCard('dveri-metaloplastykovi/', 'hero-dveri-mp', 'Металопластикові двері', ['Понад 2000 моделей', 'Німецька фурнітура GU, KTR, KTN', 'Для будинку, балкона та офісу'])}
    ${doorCard('dveri-vhidni-bronovani/', 'br-1', 'Броньовані двері', ['Від економ до еліт класу', 'Нестандартні розміри', 'Каталог понад 1000 моделей'])}
    ${doorCard('dveri-mizhkimnatni-chernivtsi/', 'hero-mizh', 'Міжкімнатні двері', ['Прямі поставки від 4-х фабрик', 'На 7% дешевше ринку', 'Одностулкові, двостулкові, розсувні'])}
  </div>
</section>
<section class="section section--paper" id="pidbir">
  <div class="container">
    ${head({ num: '01', kick: 'Підбір дверей', title: 'Які двері вас цікавлять?', lead: 'Пройдіть коротке опитування — і ми підберемо найкращий варіант саме під ваш бюджет. Наприкінці ви отримаєте розрахунок і каталог.' })}
    ${chooser()}
  </div>
</section>
${trust({ num: '02' })}
${process({ num: '03', source: 'Двері: як замовити' })}
${services({ num: '04', thing: 'двері', thingGen: 'дверей', gift: false })}
${consult({ title: 'Не знаєте, які двері вибрати?', text: 'Наші менеджери вам допоможуть! Залиште номер і отримайте безкоштовну консультацію.', source: 'Двері: фінальна форма', interest: 'Двері' })}
`,
};

export default [hub, mp, br, mz];
