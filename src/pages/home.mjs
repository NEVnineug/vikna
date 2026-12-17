import { SITE, WINDOW_BENEFITS, telLink } from '../lib/data.mjs';
import { u, img, icon, kicker } from '../lib/html.mjs';
import { quickForm } from '../lib/layout.mjs';
import { head, btn, callBtn, trust, process, videos, services, consult, brands, priceTable, accordion, ul, leadAttrs, seal } from '../lib/blocks.mjs';

const products = [
  { cls: 'pcard--xl', href: 'vikna/', img: 'cat-vikna', title: 'Металопластикові вікна', fact: 'Гарантія до 15 років. Вибір із кращих вікон світу: REHAU, VEKA, WDS та інші профілі.', tag: 'Офіційний представник VEKA та REHAU', interest: 'Металопластикові вікна' },
  { cls: 'pcard--m', href: 'dveri-metaloplastykovi/', img: 'cat-dveri-mp', title: 'Металопластикові двері', fact: 'Понад 2000 моделей у наявності.', interest: 'Металопластикові двері' },
  { cls: 'pcard--m', href: 'dveri-vhidni-bronovani/', img: 'br-7', title: 'Броньовані двері', fact: 'Від економ до еліт класу. Виготовляємо нестандартні розміри.', interest: 'Броньовані двері' },
  { cls: 'pcard--m', href: 'dveri-mizhkimnatni-chernivtsi/', img: 'cat-dveri-mizh', title: 'Міжкімнатні двері', fact: 'Ціни на 7% нижчі за ринок — завдяки ексклюзивним правам.', interest: 'Міжкімнатні двері' },
  { cls: 'pcard--m', href: 'balkon-chernivtsi/', img: 'cat-balkon', title: 'Засклення балконів', fact: 'Кожен проєкт — унікальний і адаптований під замовника.', interest: 'Засклення балкона' },
  { cls: 'pcard--w pcard--dark', href: 'facede/', img: 'hero-facade', title: 'Алюмінієві конструкції', fact: 'Скління фасадів, зимові сади, вікна та двері з алюмінію.', interest: 'Алюмінієві конструкції' },
];

const pcard = (p) => `<article class="pcard ${p.cls}" data-reveal>
  <div class="pcard__media">${img(p.img, p.title, { sizes: p.cls.includes('xl') ? '(min-width: 1000px) 50vw, 100vw' : '(min-width: 1000px) 25vw, (min-width: 760px) 50vw, 100vw' })}${p.tag ? `<span class="pcard__tag">${p.tag}</span>` : ''}</div>
  <div class="pcard__body">
    <h3 class="pcard__title"><a href="${u(p.href)}">${p.title}</a></h3>
    <p class="pcard__fact">${p.fact}</p>
    <div class="pcard__foot">
      <span class="pcard__go">Детальніше ${icon('arrow')}</span>
      <button class="pcard__price" type="button" ${leadAttrs({ title: `${p.title}: дізнатися ціну`, source: 'Головна: продукція', interest: p.interest })}>Дізнатися ціну</button>
    </div>
  </div>
</article>`;

export default {
  path: '',
  active: 'home',
  title: 'Вікна та двері в Чернівцях від виробника — знижка −35% | Вікна Двері Чернівці',
  description: 'Металопластикові вікна REHAU, VEKA, WDS, вхідні, броньовані та міжкімнатні двері, засклення балконів у Чернівцях і області. Безкоштовний замір, гарантія до 15 років, знижка −35%.',
  body: () => `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__copy">
      <p class="hero__eyebrow"><span class="dot"></span>Вікна · Двері · Балкони — Чернівці та область</p>
      <h1 class="h1 hero__title">Вікна та двері в Чернівцях <span class="hl">зі знижкою <span class="nw">−35%</span></span></h1>
      <p class="hero__lead">Металопластикові вікна REHAU, VEKA, WDS, понад 3000 моделей дверей і засклення балконів. Безкоштовний замір, професійний монтаж і гарантія до 15 років.</p>
      <div class="btn-row">
        ${btn('Дізнатися ціну зі знижкою', { lead: { title: 'Дізнайтеся ціну зі знижкою −35%', text: 'Залиште номер — надішлемо ціни та повний каталог вікон і дверей. Знижку закріпимо за вашим номером.', source: 'Головна: перший екран' } })}
        ${callBtn()}
      </div>
      <ul class="hero__proof">
        <li><b>14 750+</b><span>задоволених клієнтів</span></li>
        <li><b>18 років</b><span>на ринку України</span></li>
        <li><b>1 місце</b><span>«Народний бренд» 2023</span></li>
      </ul>
    </div>
    <div class="hero__media">
      <div class="frame frame--cross">${img('hero-home', 'Сучасне металопластикове вікно в оселі', { eager: true, sizes: '(min-width: 1000px) 46vw, 100vw' })}</div>
      ${seal()}
      <div class="hero__card">
        <p class="hero__card-title">Безкоштовний розрахунок</p>
        <p>Залиште номер — менеджер підбере рішення під ваш бюджет і закріпить знижку.</p>
        ${quickForm({ id: 'hero', source: 'Головна: форма на першому екрані', button: 'Отримати розрахунок' })}
      </div>
    </div>
  </div>
</section>

${brands()}

<section class="section" id="produktsiia">
  <div class="container">
    ${head({ num: '01', kick: 'Продукція та послуги', title: 'Усе для вашого дому — від вікна до вхідних дверей', lead: 'Обирайте з тисяч моделей: у наявності понад 3000 моделей дверей і різні профілі вікон. Повний каталог надішлемо безкоштовно.' })}
    <div class="bento">${products.map(pcard).join('')}</div>
  </div>
</section>

<section class="promo" aria-labelledby="promo-title">
  <div class="container promo__in">
    <p class="promo__big" aria-hidden="true">−35%</p>
    <div>
      <h2 class="promo__title" id="promo-title">Знижка 35% на вікна та двері в Чернівцях і області</h2>
      <p class="promo__text">Залиште номер — отримаєте ціни, повний каталог і закріплену за вами знижку. Акція діє <span data-deadline>до кінця місяця</span>.</p>
      <p class="promo__days">${icon('clock', 'i i--sm')}<span data-days>Акція діє до кінця місяця</span></p>
    </div>
    <div class="promo__form">
      ${quickForm({ id: 'promo', source: 'Головна: промо −35%', button: 'Отримати знижку', dark: true })}
      <p class="promo__form-note">Безкоштовно і ні до чого не зобов'язує.</p>
    </div>
  </div>
</section>

${trust({ num: '02' })}

${process({ num: '03', source: 'Головна: як замовити' })}

${videos({ num: '04' })}

<section class="section" id="tsiny">
  <div class="container">
    ${head({ num: '05', kick: 'Ціни', title: 'Орієнтовна вартість вікон', lead: 'Точну ціну з урахуванням розмірів, профілю, доставки та монтажу розрахує замірник — безкоштовно.' })}
    <div class="price-wrap">
      ${priceTable()}
      <div class="price-note" data-reveal>
        <p>Точна ціна залежить від розмірів, профілю, склопакета та фурнітури.</p>
        <div>
          <p style="margin-bottom:18px">Отримайте точний розрахунок для своїх вікон — дзвінком, у Viber або Telegram.</p>
          ${btn('Розрахувати мої вікна', { cls: 'btn--dark btn--block', lead: { title: 'Точний розрахунок вартості вікон', source: 'Головна: ціни', interest: 'Розрахунок вікон' } })}
        </div>
      </div>
    </div>
  </div>
</section>

${services({ num: '06', thing: 'вікна та двері', thingGen: 'вікон і дверей' })}

<section class="section section--paper">
  <div class="container knowledge">
    ${head({ num: '07', kick: 'Корисно знати', title: 'Металопластикові вікна та двері для дому й офісу', lead: 'Надійні конструкції з сучасного ПВХ, що прослужать довгі роки. Ось що варто знати перед вибором.', action: `<a class="link-arrow" href="${u('vikna/')}">Усе про вікна ${icon('arrow', 'i i--sm')}</a>` })}
    ${accordion([
      ['Чому варто обрати металопластикові вікна та двері?', `<p>Металопластикові конструкції вже давно замінили дерев'яні — вони міцніші, довговічніші та енергоефективніші. Ідеально підходять для квартир, будинків, котеджів, офісів і комерційних приміщень. ПВХ стійкий до перепадів температур, вологості та ультрафіолету, а сучасні склопакети забезпечують комфорт протягом десятків років.</p>`],
      ['Переваги пластикових вікон', `<ul class="list">${WINDOW_BENEFITS.map(([t, d]) => `<li><b>${t}:</b> ${d.charAt(0).toLowerCase() + d.slice(1)}</li>`).join('')}</ul>`],
      ['Призначення та особливості', `<p><b>Для чого:</b></p>${ul(['Для квартири, будинку, котеджу', 'Для кухні, спальні, вітальні', 'Для дитячої, ванної, балкона та дачі', 'Панорамне скління для комерційних приміщень'])}<p><b>Особливості наших вікон і дверей:</b></p>${ul(['Енергозберігаючі та термостійкі', 'Протиударні та з аргоном', 'Захист від злому і шуму', 'Сонцезахисні та тоновані', 'Можливість вбудованих жалюзі та москітних сіток'])}`],
      ['Фурнітура', `<p>Пропонуємо широкий вибір фурнітури — від базових ручок і петель до посилених замків та елементів безпеки. Особливо важливо для квартир на перших поверхах або заміських будинків: надійний захист без громіздких ґрат.</p>`],
      ['Як доглядати за ПВХ-вікнами', `${ul(['Протирайте скло та рами м\'якою тканиною з побутовими мийними засобами', 'Перевіряйте дренажні отвори та протирайте їх насухо', 'Змащуйте петлі 1–2 краплями масла', 'Ущільнювачі обробляйте спеціальними засобами'])}<p>Правильний догляд продовжує життя вікон і дверей на десятки років, зберігаючи їхню естетику та функціональність.</p>`],
      ['Чому «Вікна Двері Чернівці»?', ul(['Надійність та висока якість виробів', 'Швидке та професійне встановлення', 'Гарантія на всі вироби та роботи', 'Індивідуальний підхід до кожного клієнта', 'Консультації та підбір оптимальних рішень для дому та офісу'])],
    ])}
  </div>
</section>

${consult({ title: 'Дізнайтеся ціни на вікна та двері', text: 'Залиште дані — отримаєте ціни та знижку −35% на нашу продукцію в подарунок.', source: 'Головна: фінальна форма' })}
`,
};
