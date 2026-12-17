(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const main = $('#content');
  const menu = $('#menu');
  const toggle = $('#toggle');
  const vision = $('#vision');
  const primary = $('header .primary');
  const bar = $('header .bar');
  const address = $('address').textContent.trim();
  const data = window.DATA || {};
  const documents = [...(data.documents || [])].sort((a,b) => docDate(b).localeCompare(docDate(a)));
  const contacts = data.contacts || [];
  const news = data.news || [];
  const residents = data.residents || [];
  // Темы встроены в приложение, чтобы раздел работал и со старым index.html.
  const business = [
    {
      "id": "start",
      "title": "Открыть своё дело",
      "description": "Регистрация ИП, ООО и самозанятости",
      "keywords": "открыть ип зарегистрировать ип открыть ооо свое дело начать бизнес с нуля предприниматель регистрация бизнеса самозанятый самозанятость налоговая фнс мой налог нпд",
      "steps": [
        "Для регистрации ИП или ООО откройте сервис ФНС. Для самозанятости перейдите на страницу «Мой налог».",
        "Выберите подходящий вариант регистрации. Сервис подскажет, какие данные и документы подготовить.",
        "Проверьте заявление, отправьте его через выбранный сервис и дождитесь ответа ФНС."
      ],
      "note": "Если нужна помощь с выбором формы бизнеса, позвоните в региональный центр «Мой бизнес».",
      "links": [
        {
          "title": "Зарегистрировать ИП или ООО в ФНС",
          "url": "https://service.nalog.ru/gosreg/"
        },
        {
          "title": "Стать самозанятым через «Мой налог»",
          "url": "https://npd.nalog.ru/"
        },
        {
          "title": "Консультации центра «Мой бизнес»",
          "url": "https://mbkaliningrad.ru/consult/"
        }
      ],
      "contact": {
        "title": "Центр «Мой бизнес» Калининградской области",
        "phone": "+7 (4012) 994-588"
      }
    },
    {
      "id": "support",
      "title": "Найти меры поддержки",
      "description": "Программы для малого бизнеса и самозанятых",
      "keywords": "помощь предпринимателям поддержка мсп льготы кредиты микрозайм льготное финансирование грант субсидия субсидии самозанятые обучение малое среднее предпринимательство мой бизнес восток инвест",
      "steps": [
        "Посмотрите объявления администрации округа и программы центра «Мой бизнес».",
        "Сравните условия для вашей сферы деятельности. Проверьте, кто может участвовать и когда заканчивается приём заявок.",
        "Уточните у организатора список документов и отправьте заявку способом, указанным в программе."
      ],
      "note": "В архиве округа встречаются завершённые программы. Перед подготовкой документов проверьте дату объявления.",
      "links": [
        {
          "title": "Поддержка предпринимателей в округе",
          "url": "https://admnesterov.ru/?page_id=12841"
        },
        {
          "title": "Меры поддержки в Калининградской области",
          "url": "https://mbkaliningrad.ru/"
        },
        {
          "title": "Услуги для самозанятых",
          "url": "https://mbkaliningrad.ru/services_for_self-employed/"
        }
      ],
      "contact": {
        "title": "Отдел по социальной и экономической работе",
        "phone": "+7 (40144) 2-27-50"
      }
    },
    {
      "id": "property",
      "title": "Арендовать имущество",
      "description": "Муниципальные помещения и оборудование для МСП",
      "keywords": "помещение аренда арендовать офис здание склад торговая точка недвижимость имущество имущественная поддержка мсп самозанятые автомагазин транспорт",
      "steps": [
        "Откройте самый свежий перечень имущества округа. Найдите объект по адресу или назначению.",
        "Выпишите номер в реестре и посмотрите, есть ли ограничения или действующий договор аренды.",
        "Назовите номер объекта специалисту администрации. Уточните, свободен ли он сейчас, какова стоимость аренды и как подать заявку."
      ],
      "note": "Перечень включает и занятые объекты. Наличие в списке само по себе не означает, что объект свободен.",
      "links": [
        {
          "title": "Перечни муниципального имущества для МСП",
          "url": "https://admnesterov.ru/?page_id=25943"
        },
        {
          "title": "Имущественная поддержка бизнеса",
          "url": "https://admnesterov.ru/?page_id=27793"
        }
      ],
      "contact": {
        "title": "Отдел по социальной и экономической работе",
        "phone": "+7 (40144) 2-27-50"
      }
    },
    {
      "id": "auctions",
      "title": "Найти торги и участки",
      "description": "Продажа имущества и аренда земли на аукционе",
      "keywords": "земля земельный участок земля в аренду земельные участки аренда земли торги аукционы лот лоты извещение продажа купить сельхоз земли кадастровый номер",
      "steps": [
        "Откройте объявления округа или реестр ГИС Торги. Для поиска по территории укажите Калининградскую область и Нестеровский округ.",
        "Проверьте назначение участка или здания, форму торгов, начальную цену и срок подачи заявки.",
        "В извещении найдите условия участия и адрес электронной площадки. Заявку подавайте на площадке, которую указал организатор."
      ],
      "note": "По вопросам о конкретном лоте обращайтесь к организатору из извещения. По вопросам о земле можно позвонить в отдел округа.",
      "links": [
        {
          "title": "Аукционы и конкурсы округа",
          "url": "https://admnesterov.ru/?page_id=12946"
        },
        {
          "title": "Реестр лотов ГИС Торги",
          "url": "https://torgi.gov.ru/new/public/lots/reg"
        },
        {
          "title": "Земля для сельского хозяйства",
          "url": "https://admnesterov.ru/?page_id=49095"
        }
      ],
      "contact": {
        "title": "Отдел земельных отношений и муниципального земельного контроля",
        "phone": "+7 (40144) 2-28-98"
      }
    },
    {
      "id": "procurement",
      "title": "Участвовать в закупках",
      "description": "Закупки администрации для поставщиков и подрядчиков",
      "keywords": "поставщик поставщикам тендер тендеры муниципальный заказ госзакупки закупки закупок еис 44 фз 44-фз контракт номер извещения инн 3920000800 подряд работы услуги поставка",
      "inn": "3920000800",
      "steps": [
        "Скопируйте ИНН администрации и откройте поиск в Единой информационной системе закупок (ЕИС).",
        "В поле заказчика укажите ИНН. Для поиска действующих закупок выберите этап «Подача заявок».",
        "Откройте извещение, проверьте требования к поставщику, срок и место исполнения контракта. Перейдите на указанную электронную площадку."
      ],
      "note": "У школ, детских садов и других учреждений свои ИНН. Чтобы найти их закупки, укажите название нужного учреждения.",
      "links": [
        {
          "title": "Поиск закупок в ЕИС",
          "url": "https://zakupki.gov.ru/epz/order/extendedsearch/results.html"
        },
        {
          "title": "Справочник администрации",
          "url": "https://admnesterov.ru/?page_id=23"
        }
      ],
      "contact": {
        "title": "Общая приёмная администрации",
        "phone": "+7 (40144) 2-22-35"
      }
    },
    {
      "id": "investment",
      "title": "Подобрать площадку для проекта",
      "description": "Инвестиционные площадки и контакты для инвесторов",
      "keywords": "инвестиции инвестор инвесторам инвестиционный паспорт инвестиционные проекты площадка земля производство предприятие строительство инфраструктура линейная",
      "steps": [
        "Изучите инвестиционный паспорт округа и откройте паспорта площадок.",
        "Сравните площадь, подъездные пути и доступные коммуникации. Например, в подборке есть участок 7 га на улице Линейной в Нестерове.",
        "Подготовьте описание проекта и требования к участку. Обсудите со специалистом доступность площадки и условия подключения к сетям."
      ],
      "note": "Паспорт округа составлен на 1 января 2024 года. Актуальные условия и наличие свободных площадок уточните в администрации.",
      "links": [
        {
          "title": "Паспорта инвестиционных площадок",
          "url": "https://admnesterov.ru/?page_id=21859"
        },
        {
          "title": "Инвестиционный паспорт округа",
          "url": "https://admnesterov.ru/?page_id=21882"
        },
        {
          "title": "Контакты для инвесторов",
          "url": "https://admnesterov.ru/?page_id=21867"
        }
      ],
      "contact": {
        "title": "Анатолий Викентьевич Клочко, ответственный за работу с инвесторами",
        "phone": "+7 (40144) 2-27-50"
      }
    }
  ];
  const admin = data.administration || {};
  const visit = admin.visit || {
    schedule: 'Первый и третий вторник каждого месяца с 14:00.',
    address: 'г. Нестеров, ул. Черняховского, д. 20',
    phone: '+7 (40144) 2-12-35', url: 'https://admnesterov.ru/?page_id=45916'
  };
  const officials = [admin.chief, ...(admin.deputies || []), admin.mayor].filter(Boolean);
  const otherUnits = (admin.other || []).map(title => {
    if (title === 'Единая дежурно-диспетчерская служба') {
      return { title, keywords: 'ЕДДС круглосуточно диспетчерская', phone: residents.find(r => r.id === 'water')?.extraPhone };
    }
    return { title };
  });
  const collections = { residents, business, documents, contacts, news };
  const pages = {
    home: 'Администрация Нестеровского округа',
    district: 'Об округе', business: 'Бизнесу',
    residents: 'Жителям', administration: 'Администрация',
    documents: 'Документы', contacts: 'Контакты отделов',
    appeals: 'Подать обращение', news: 'Новости округа', search: 'Поиск по сайту'
  };
  const services = [
    { title: pages.residents, keywords: 'жители ситуации жизненные вопросы помощь', path: '#residents' },
    { title: pages.business, keywords: 'бизнес предпринимателям предпринимательство малый средний бизнес', path: '#business' },
    { title: pages.documents, keywords: 'постановления решения нормативные акты', path: '#documents' },
    { title: pages.contacts, keywords: 'отделы телефоны сотрудники администрация', path: '#contacts' },
    { title: 'Общая приёмная', keywords: 'контакты телефон адрес администрация 2-22-35 admnesterov@gov39.ru ' + address, path: '#contacts' },
    { title: 'Подать обращение онлайн', keywords: 'обращения написать письмо жалоба заявление интернет приемная пожаловаться куда как обратиться сообщить о проблеме написать в администрацию', path: '#appeals' },
    { title: 'Руководство администрации', keywords: 'администрация глава заместители руководство округа совет депутатов', path: '#administration' },
    { title: 'Структура администрации', keywords: 'администрация подразделения отделы управления', path: '#administration?tab=structure' },
    ...officials.map(person => ({
      title: `${person.name} · ${person.role}`, phone: person.phone, keywords: 'руководство администрация', path: '#administration'
    })),
    { title: 'Личный приём граждан', keywords: `записаться запись глава главы администрации график приёма расписание депутатов ${visit.schedule} ${admin.chief?.name || ''}`, phone: visit.phone, path: '#administration?tab=visit' },
    ...otherUnits.map(unit => ({ ...unit, path: route('administration',{ tab: 'structure', q: unit.title }) })),
    { title: 'Направить обращение почтой', keywords: 'письмо адрес почта ' + address, path: '#appeals?via=post' },
    { title: pages.news, keywords: 'новости события', path: '#news' }
  ];
  let page, params, noticeTimer;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
  function route(name, values = {}) {
    const query = new URLSearchParams(Object.entries(values).filter(([,v]) => v)).toString();
    return '#' + name + (query ? '?' + query : '');
  }
  const link = (url, label, cls = '') => `<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener">${escape(label)}</a>`;
  const tel = phone => `<a href="tel:${phone.replace(/[^\d+]/g,'')}">${escape(phone)}</a>`;
  const copy = (value, label) => `<button type="button" class="copy" data-copy="${escape(value)}">${label}</button>`;
  const magnifier = '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>';

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g,' ').trim();
  }
  // Сопоставляем начало слова, чтобы «освещение» не находило «просвещение».
  const topics = [
    { words: /^(фонар|освещ|светильник|лампоч|электричеств|электроснабж|свет$|света$)/, office:'housing' },
    { words: /^(мусор|отход|контейнер|свалк|тко$|тбо$|уборк|благоустрой|отоплен|теплоснабж|канализац|жкх$|коммунал)/, phrase:/нет тепла|не убирают снег|не чистят снег/, office:'housing' },
    { words: /^(дорог|дорож|асфальт|тротуар|выбоин|ям[аыуе]$|ям$|ямочн|колдобин)/, office:'housing', situation:'road' },
    { words: /^(вод[аыеу]$|водой$|водоснабж|водопровод|напор)/, office:'housing', situation:'water' },
    { words: /^(капремонт|крыш|кровл|фасад|подвал)/, phrase:/капитальн[а-я]* ремонт/, office:'housing', situation:'repair' },
    { words: /^(жиль|жилищ|квартир)/, phrase:/молод[а-я]* семь/, office:'social', situation:'family' },
    { words: /^(детсад|садик|ясл|дошкольн)/, phrase:/детск[а-я]* сад|в сад(у|е)?$|^сад$/, office:'education', situation:'kindergarten' },
    { words: /^(участ[ок]|земл|кадастр|межеван|ижс$)/, office:'land', situation:'land' },
    { words: /^(мсп$|предпринимат|бизнес|самозанят|ип$)/, office:'economy', business:true },
    { words: /^(пособи|соцзащит|льгот|выплат)/, office:'social' },
    { words: /^(школ|образован)/, office:'education' },
    { words: /^(газификац|газ$|газа$)/, office:'architecture' },
    { words: /^(пожалова|жалоб|обращени|обратиться|сообщить)/ }
  ];
  function topicFor(query) {
    const text = normalize(query);
    const words = text.split(' ');
    return topics.find(topic => words.some(word => topic.words.test(word)) || topic.phrase?.test(text));
  }
  function termIndex(text, word) {
    let index = text.indexOf(word);
    if (word !== 'ип' && !word.startsWith('освещ')) return index;
    while (index >= 0) {
      const before = text[index - 1] || '';
      const after = text[index + word.length] || '';
      if (!/[а-яa-z0-9]/.test(before) && (word !== 'ип' || !/[а-яa-z0-9]/.test(after))) return index;
      index = text.indexOf(word,index + 1);
    }
    return -1;
  }
  function matches(item, query) {
    const normalized = normalize(query);
    if (!normalized) return !query.trim();
    const text = normalize([item.title, item.type, item.topic, item.number, item.date,
      item.keywords, item.summary, item.head, item.phone, item.phone?.replace(/\D/g,''),
      item.extraLabel, item.extraPhone, item.steps?.join(' '), item.description,
      item.links?.map(entry => entry.title).join(' '), item.inn && 'ИНН администрации ' + item.inn].join(' '));
    return normalized.split(' ').every(word => {
      const term = word.length >= 5 ? word.replace(/(ого|ому|ами|ов|ия|ие|ий|ая|ый|ых|ам|ей|а|ы|я|и|у|е)$/,'') : word;
      return termIndex(text,term) >= 0;
    });
  }
  function relatedRows(key, items, query, topic) {
    const priority = key === 'contacts' ? topic?.office : key === 'residents' ? topic?.situation : '';
    const preferred = item => (priority && item.id === priority) ||
      (key === 'services' && topic && item.path === (topic.business ? '#business' : '#appeals'));
    return items.filter(item => preferred(item) || matches(item,query))
      .sort((a,b) => Number(!!preferred(b)) - Number(!!preferred(a)));
  }
  function businessMatches(query) {
    if (!query.trim()) return business;
    const words = normalize(query).split(' ').filter(word => word && !['я','хочу','мне','как','где','можно','нужно','в','на','для','и'].includes(word));
    if (!words.length) return [];
    // Сначала ищем прямое совпадение, чтобы «торги» не находили «торговую точку».
    const direct = business.filter(item => {
      const text = normalize([item.title,item.description,item.keywords,item.inn,...item.steps].join(' '));
      return words.every(word => word === 'ип' ? text.split(' ').includes(word) : text.includes(word));
    });
    const rows = direct.length ? direct : business.filter(item => matches(item,words.join(' ')));
    if (!rows.length && topicFor(query)?.business) {
      const id = words.some(word => /^(ип$|откры|регист|самозанят)/.test(word)) ? 'start' : 'support';
      return business.filter(item => item.id === id);
    }
    return rows;
  }
  const district = window.createDistrictView({route, escape, link, phoneBlock, magnifier, normalize});
  const groups = [
    ['services','Разделы сайта', services], ['documents', pages.documents, documents],
    ['contacts', pages.contacts, contacts], ['residents', pages.residents, residents],
    ['district', pages.district, district.search], ['business', pages.business, business], ['news', pages.news, news]
  ];
  function findAll(query) {
    if (!normalize(query)) return [];
    const topic = topicFor(query);
    const numbered = /^№\s*\d+\s*([-–—]?\s*[а-яa-z])?$/i.test(query.trim());
    const found = groups.map(([key,label,items]) => {
      if (numbered && key !== 'documents') return [key,label,[]];
      if (key === 'district') return [key,label,district.find(query)];
      if (key === 'business') return [key,label,businessMatches(query)];
      if (key === 'documents') return [key,label,findDocuments(query,{},true)];
      return [key,label,relatedRows(key,items,query,topic)];
    });
    if (topic) {
      const order = topic.business ? ['business','contacts','services'] : ['contacts','services','residents'];
      const priority = ([key]) => order.includes(key) ? order.indexOf(key) : order.length;
      found.sort((a,b) => priority(a)-priority(b));
    }
    return found;
  }
  function globalSearch(query = '') {
    return `<form id="global" class="lookup" role="search">
      <div class="search">${magnifier}
        <input type="search" aria-label="Поиск по сайту" placeholder="Поиск по сайту" name="q" value="${escape(query)}" autocomplete="off" aria-controls="suggestions">
        <button class="btn" type="submit">Найти</button>
      </div>
      <div id="suggestions" class="suggestions" hidden></div>
    </form>
    <div class="hints"><span>Часто ищут</span>
      <a href="${route('search',{q:'Устав округа'})}">Устав округа</a>
      <a href="${route('search',{q:'ЖКХ'})}">ЖКХ</a>
      <a href="#appeals?via=visit">Приём граждан</a>
    </div>`;
  }
  function suggestions(value) {
    const box = $('#suggestions');
    const query = value.trim();
    if (!normalize(query)) { box.hidden = true; return; }
    const matchesByGroup = findAll(query).filter(([, ,rows]) => rows.length);
    // Сначала показываем по одному совпадению из каждого раздела.
    const items = [0,1,2,3,4].flatMap(index => matchesByGroup.filter(([, ,rows]) => rows[index]).map(([key,label,rows]) => {
      const item = rows[index];
      const title = key === 'documents' && item.type !== 'Устав' ? docNumber(item) + ' ' + item.title : item.title;
      const path = key === 'business' ? businessPath(item,query)
        : key === 'documents' ? docPath(item,query) : item.path || route(key,{id:item.id});
      return `<a href="${escape(path)}"><small>${label}</small><span>${escape(title)}</span></a>`;
    })).slice(0,5);
    box.innerHTML = items.join('') + `<a href="${route('search',{q:query})}">${items.length ? 'Показать все результаты' : 'Искать по сайту'} «${escape(query)}»</a>`;
    box.hidden = false;
  }
  function home() {
    const cards = [
      ['documents','doc','Постановления, решения и устав округа'],
      ['contacts','contacts','Телефоны отделов и специалистов'],
      ['appeals','appeal','Онлайн, по почте или на личном приёме']
    ];
    return `<section class="hero">
      <img class="landscape" src="assets/hero.webp" alt="" fetchpriority="high">
      <div class="intro"><h1>Администрация<br>Нестеровского округа</h1>${globalSearch()}</div>
    </section>
    <nav class="grid actions" aria-label="Основные действия">
      ${cards.map(([name,icon,desc]) => `<a class="action card" href="#${name}">
        <span><strong>${pages[name]}</strong><small>${desc}</small></span>
        <img src="assets/${icon}.svg" alt=""></a>`).join('')}
    </nav>
    ${residents.length ? `<section class="resident-preview">
      <div class="section-head"><h2>Жителям</h2><a href="#residents">Все ситуации</a></div>
      <div class="grid">${residents.slice(0,3).map(item => residentCard(item,true)).join('')}</div>
    </section>` : ''}
    <section><div class="section-head"><h2>Новости округа</h2><a href="#news">Все новости</a></div>
      <div class="grid">${news.slice(0,3).map(story).join('')}</div>
    </section>`;
  }
  function businessPath(item, globalQuery) {
    // Маршрут хранит исходный запрос и для нового окна, и для кнопки «Назад».
    return route('business', {id:item.id, q:globalQuery || params.get('q'), from:globalQuery ? 'search' : ''});
  }
  function businessCard(item) {
    const path = businessPath(item,page === 'search' ? params.get('q') : '');
    return `<a class="resident-card business-card card" href="${escape(path)}">
      <img src="assets/business-${encodeURIComponent(item.id)}.svg" alt="">
      <span>${escape(item.title)}<small>${escape(item.description)}</small></span>
    </a>`;
  }
  function businessGuide(item) {
    const query = params.get('q');
    const fromSearch = params.get('from') === 'search';
    const back = route(fromSearch ? 'search' : 'business',{q:query});
    const resources = (item.links || []).filter(entry => entry.url && entry.title);
    return `<p class="resident-intro">${escape(item.description)}</p>
      <div class="columns resident-guide business-guide">
        <section class="card panel">
          <h2>Что делать</h2>
          ${item.inn ? `<div class="business-inn">
            <div><span>ИНН администрации</span><strong>${escape(item.inn)}</strong></div>
            ${copy(item.inn,'Копировать ИНН')}
          </div>` : ''}
          <ol class="steps">${item.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
          ${item.note ? `<p class="business-note">${escape(item.note)}</p>` : ''}
          ${resources.length ? `<div class="business-links"><h2>Полезные ссылки</h2>
            ${resources.map(entry => link(entry.url,entry.title)).join('')}</div>` : ''}
        </section>
        <aside class="card panel department">
          <h2>Куда обратиться</h2>
          ${item.contact?.title ? `<strong>${escape(item.contact.title)}</strong>` : ''}
          ${item.contact?.phone ? phoneBlock(item.contact.phone) : '<a href="#contacts">Контакты отделов</a>'}
          <a class="btn" href="#appeals">Подать обращение</a>
        </aside>
      </div>
      <a class="soft more" href="${escape(back)}">${query ? 'К результатам поиска' : 'Все темы для бизнеса'}</a>`;
  }
  function residentCard(item, compact = false) {
    return `<a class="resident-card card" href="${route('residents',{id:item.id})}">
      <img src="assets/resident-${encodeURIComponent(item.id)}.svg" alt="">
      <span>${compact ? '' : `<small>${escape(item.topic)}</small>`}${escape(item.title)}</span>
    </a>`;
  }
  function residentGuide(item) {
    const department = contacts.find(entry => entry.id === item.contact);
    const relatedDoc = documents.find(entry => entry.id === item.docId);
    const extra = item.extraPhone ? `<div class="resident-phone">
      <strong>${escape(item.extraLabel || 'Дополнительный телефон')}</strong>
      <div class="row">${tel(item.extraPhone)}${copy(item.extraPhone,'Копировать номер')}</div>
    </div>` : '';
    const office = department ? `<aside class="card panel department">
      <h2>Куда обратиться</h2>
      <strong>${escape(department.title)}</strong>
      ${department.phone ? `<div class="row">${tel(department.phone)}${copy(department.phone,'Копировать номер')}</div>` : ''}
      <a href="${route('contacts',{id:department.id})}">Контакты отдела</a>
      <a class="btn" href="#appeals">Подать обращение</a>
    </aside>` : '';
    return `<div class="columns resident-guide">
      <section class="card panel">
        <h2>Что делать</h2>
        ${extra}
        <ol class="steps">${item.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
        ${relatedDoc ? `<a class="related" href="${route('documents',{id:relatedDoc.id})}">${escape(relatedDoc.type)} ${escape(docNumber(relatedDoc))} · ${escape(relatedDoc.title)}</a>` : ''}
        ${item.source ? link(item.source,item.sourceLabel || 'Официальная информация','related') : ''}
        ${department ? '' : '<a href="#appeals" class="btn">Подать обращение</a>'}
      </section>
      ${office || reception()}
    </div><a class="soft more" href="#residents">Все ситуации</a>`;
  }
  function residentHelp() {
    return `<aside class="card panel resident-help"><h2>Не нашли свою ситуацию?</h2>
      <p>Позвоните в общую приёмную по номеру ${tel('+7 (40144) 2-22-35')}. Вам подскажут, в какой отдел обратиться.</p>
      <div class="row"><a href="#contacts">Контакты отделов</a><a href="#appeals">Подать обращение</a></div>
    </aside>`;
  }
  function story(item) {
    return `<a class="story card" href="${route('news',{id:item.id})}">
      ${item.image ? `<img src="${escape(item.image)}" alt="">` : ''}
      <div class="story-body">${meta(item)}<h3>${escape(item.title)}</h3></div></a>`;
  }
  function meta(item) {
    return `<div class="meta"><time>${escape(item.date)}</time><span>${escape(item.topic)}</span></div>`;
  }
  // Документы. Индекс строится по мере поиска, исходный текст сохраняется для выдержек.
  function docDate(item) {
    return (item.date || '').split('.').reverse().join('-');
  }
  function docNumber(item) {
    return item.number && item.type !== 'Устав' ? '№ ' + String(item.number).replace(/^№\s*/, '') : '';
  }
  const docIndex = new WeakMap();
  function indexedDoc(item) {
    if (!docIndex.has(item)) {
      const text = (item.body || '').replace(/\s+/g,' ').trim();
      const meta = normalize([item.title,item.type,docNumber(item),item.date,item.topic,item.keywords].join(' '));
      docIndex.set(item,{meta,text,body:text.toLowerCase().replace(/ё/g,'е')});
    }
    return docIndex.get(item);
  }
  const docValues = {
    year: [...new Set(documents.map(item => docDate(item).slice(0,4)).filter(Boolean))],
    type: [...new Set(documents.map(item => item.type).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru')),
    topic: [...new Set(documents.map(item => item.topic).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru'))
  };
  function archiveState() {
    const state = {q:params.get('q') || ''};
    for (const [key,allowed] of Object.entries(docValues)) {
      state[key] = allowed.includes(params.get(key)) ? params.get(key) : '';
    }
    for (const key of ['from','to']) {
      const value = params.get(key) || '';
      const date = new Date(value);
      state[key] = /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime()) &&
        date.toISOString().slice(0,10) === value ? value : '';
    }
    return state;
  }
  function docTerms(query) {
    return normalize(query).split(' ').filter(Boolean).map(word =>
      word.length >= 5 ? word.replace(/(ого|ому|ами|ов|ия|ие|ий|ая|ый|ых|ам|ей|а|ы|я|и|у|е)$/,'') : word);
  }
  function findDocuments(query, state = {}, ranked = false) {
    const number = query.trim().match(/^(№\s*)?(\d+)(?:\s*[-–—]?\s*([а-яa-z]))?$/i);
    const numberMatches = item => {
      if (item.type === 'Устав') return false;
      const code = normalize(item.number).replace(/\s/g,'');
      return code === (number[2]+(number[3] || '')).toLowerCase() ||
        (!number[3] && code.replace(/[а-яa-z]$/,'') === number[2]);
    };
    const exact = number && (number[1] || documents.some(numberMatches));
    const terms = docTerms(query);
    const result = documents.filter(item => {
      if ((state.type && item.type !== state.type) || (state.topic && item.topic !== state.topic)) return false;
      const date = docDate(item);
      if ((state.year && !date.startsWith(state.year)) || (state.from && date < state.from) || (state.to && date > state.to)) return false;
      if (exact) return numberMatches(item);
      if (!terms.length) return !query.trim();
      const {meta,body} = indexedDoc(item);
      return terms.every(term => {
        return termIndex(meta,term) >= 0 || termIndex(body,term) >= 0;
      });
    });
    // В архиве всегда сохраняем хронологию. В общем поиске сначала показываем
    // документ с нужным названием или реквизитами, затем упоминания в тексте.
    if (ranked && result.length > 1) {
      const phrase = query.trim().toLowerCase().replace(/ё/g,'е');
      const rank = item => {
        const {meta,body} = indexedDoc(item);
        if (terms.every(term => meta.includes(term))) return 2;
        return body.includes(phrase) ? 1 : 0;
      };
      result.sort((a,b) => rank(b)-rank(a));
    }
    return result;
  }
  function excerpt(item,query,limit = 172,showStart = false) {
    if (!item.body || (!query.trim() && !showStart)) return '';
    const {meta,text,body} = indexedDoc(item);
    const phrase = query.trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
    const terms = docTerms(query).sort((a,b) => Number(meta.includes(a))-Number(meta.includes(b)) || b.length-a.length);
    const hit = [phrase,...terms].find(term => term && termIndex(body,term) >= 0);
    if (!hit) return showStart ? escape(text.slice(0,limit)) + (text.length>limit ? '…' : '') : '';
    const index = termIndex(body,hit);
    const start = Math.max(0,index-Math.floor(limit*.35));
    const end = Math.min(text.length,Math.max(index+hit.length,start+limit));
    return (start ? '…' : '') + escape(text.slice(start,index)) +
      `<mark>${escape(text.slice(index,index+hit.length))}</mark>` +
      escape(text.slice(index+hit.length,end)) + (end<text.length ? '…' : '');
  }
  function docPath(item,globalQuery) {
    const context = globalQuery ? {origin:'search',q:globalQuery} : archiveState();
    return route('documents',{id:item.id,...context});
  }
  function archiveForm() {
    const state = archiveState();
    const advanced = state.type || state.topic || state.from || state.to || window.matchMedia('(min-width: 900px)').matches;
    return `<div class="archive-intro">
      <span>В прототипе представлена подборка документов.</span>
      <nav aria-label="Полные архивы на сайте администрации">
        ${link('https://admnesterov.ru/?page_id=12984','Все постановления')}
        ${link('https://admnesterov.ru/?page_id=17477','Все решения')}
        ${link('https://admnesterov.ru/?page_id=12982','Все распоряжения')}
      </nav>
    </div>
    <form class="archive" id="filters" role="search" aria-label="Поиск документов">
      <div class="archive-tools">
        <div class="search">${magnifier}<input name="q" type="search" value="${escape(state.q)}" autocomplete="off"
          placeholder="Номер, название или текст" aria-label="Номер, название или текст документа" aria-controls="results"></div>
        <button type="button" class="soft" id="doc-toggle" aria-controls="doc-options" aria-expanded="${!!advanced}">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg>
          <span id="doc-filter-label">Фильтры</span>
        </button>
        <button class="doc-reset" type="reset">Сбросить</button>
      </div>
      <fieldset class="doc-years"><legend>Архив по годам</legend>
        ${['',...docValues.year].map(year=>`<label>
          <input type="radio" name="year" value="${escape(year)}" ${state.year === year ? 'checked' : ''}>
          <span>${escape(year || 'Все годы')}</span></label>`).join('')}
      </fieldset>
      <div class="card doc-options" id="doc-options" ${advanced ? '' : 'hidden'}>
        <label>Категория${select('topic','Все категории',docValues.topic)}</label>
        <label>Вид документа${select('type','Все виды',docValues.type)}</label>
        <label>Дата с<input type="date" name="from" value="${state.from}"></label>
        <label>Дата по<input type="date" name="to" value="${state.to}"></label>
      </div>
    </form>`;
  }
  function filterArchive() {
    const state = archiveState();
    const n = [state.topic,state.type,state.from,state.to].filter(Boolean).length;
    $('#doc-filter-label').textContent = n ? `Фильтры (${n})` : 'Фильтры';
    const invalid = state.from && state.to && state.from > state.to;
    const rows = invalid ? [] : findDocuments(state.q,state);
    $('#count').textContent = invalid ? 'Начальная дата должна быть не позже конечной.'
      : `Документов найдено — ${rows.length}`;
    $('#results').innerHTML = rows.length ? list('documents',rows) : `<div class="card record">
      <h2>${invalid ? 'Проверьте диапазон дат' : 'Ничего не найдено'}</h2>
      <p>Измените запрос или выберите другие фильтры.</p>
      <div class="row"><button class="soft" type="reset" form="filters">Сбросить фильтры</button></div>
    </div>`;
  }
  function fileFormat(item) {
    const extension = (item.local || item.file || '').split(/[?#]/)[0].split('.').pop().toUpperCase();
    return ['PDF','DOCX','DOC'].includes(extension) ? extension : '';
  }
  function fileMeta(item) {
    const parts = [fileFormat(item)];
    if (item.pages > 0) parts.push(item.pages + ' стр.');
    if (item.bytes > 0) {
      const mb = item.bytes >= 1048576;
      const size = mb ? item.bytes/1048576 : Math.max(1,item.bytes/1024);
      parts.push(size.toLocaleString('ru-RU',{maximumFractionDigits:mb?1:0}) + (mb ? ' МБ' : ' КБ'));
    }
    return parts.filter(Boolean).join(' · ');
  }
  function docCaption(item) {
    return item.type === 'Устав' ? 'Устав · редакция от ' + item.date :
      [item.type,docNumber(item),'от',item.date].filter(Boolean).join(' ');
  }
  function recognitionNote(item) {
    return fileFormat(item) === 'PDF' ? '<small class="recognition-note">В распознанном тексте возможны ошибки. Сверяйте с оригиналом.</small>' : '';
  }
  function doc(item) {
    const query = params.get('q') || '';
    const url = docPath(item,page === 'search' ? query : '');
    const fragment = excerpt(item,query);
    return `<a class="doc-result card" href="${escape(url)}">
      <div class="meta"><span>${escape(docCaption(item))}</span>${escape(item.topic)}</div>
      <strong>${escape(item.title)}</strong>
      ${fragment ? `<p class="doc-snippet">Из текста документа · ${fragment}</p>${recognitionNote(item)}` : ''}
      <div class="doc-bottom"><span>Открыть документ</span><small>${escape(fileMeta(item))}</small></div>
    </a>`;
  }
  function documentPage(item) {
    const state = archiveState();
    const global = params.get('origin') === 'search';
    const archive = route('documents',global ? {} : state);
    const back = global ? route('search',{q:state.q}) : archive;
    const format = fileFormat(item);
    const file = item.local || item.file;
    const pdf = format === 'PDF';
    const preview = pdf && item.preview;
    const text = excerpt(item,state.q,preview ? 260 : 850,!preview);
    const title = item.type === 'Устав' ? 'Редакция от' : 'Дата документа';
    return `<nav class="crumbs" aria-label="Путь к странице">
        <a href="#home">Главная</a><a href="${escape(archive)}">Документы</a>
        ${global ? `<a href="${escape(back)}">Результаты поиска</a>` : ''}
      </nav>
      <h1 class="doc-heading">${escape(item.title)}</h1>
      <article class="card doc-page">
        <div class="doc-data">
          <h2>Реквизиты</h2>
          <dl>
            <div><dt>Вид документа</dt><dd>${escape(item.type)}</dd></div>
            ${docNumber(item) ? `<div><dt>Номер</dt><dd>${escape(docNumber(item))}</dd></div>` : ''}
            <div><dt>${title}</dt><dd>${escape(item.date)}</dd></div>
            ${item.topic ? `<div><dt>Категория</dt><dd>${escape(item.topic)}</dd></div>` : ''}
            ${fileMeta(item) ? `<div><dt>Файл</dt><dd>${escape(fileMeta(item))}</dd></div>` : ''}
          </dl>
          <div class="row doc-actions">
            ${pdf && file ? link(file,'Открыть PDF полностью','btn') : ''}
            ${item.local ? `<a class="${pdf?'soft':'btn'}" href="${escape(item.local)}" download>Скачать ${escape(format || 'файл')}</a>` :
              !pdf && file ? link(file,format ? 'Скачать '+format : 'Открыть файл','btn') : ''}
          </div>
          ${item.url ? link(item.url,'Первоисточник на сайте администрации') : ''}
        </div>
        ${preview ? `<div class="doc-preview">
          <button type="button" aria-haspopup="dialog" id="doc-enlarge">
            <img src="${escape(preview)}" alt="Первая страница документа">
            <span>Увеличить первую страницу</span>
          </button>
          <dialog id="doc-dialog" aria-label="Первая страница документа">
            <div class="zoom-tools">
              <button type="button" class="soft" data-zoom-doc="-1" aria-label="Уменьшить">−</button>
              <output id="doc-zoom-value">100%</output>
              <button type="button" class="soft" data-zoom-doc="1" aria-label="Увеличить">+</button>
              <button type="button" class="btn" id="doc-close" autofocus>Закрыть</button>
            </div>
            <div class="zoom-view" tabindex="0" aria-label="Прокрутка страницы">
              <img src="${escape(preview)}" alt="Увеличенная первая страница">
            </div>
          </dialog>
        </div>` : ''}
        ${text ? `<section class="doc-text"><h2>Фрагмент текста</h2><p>${text}</p>${recognitionNote(item)}</section>` : ''}
      </article>
      <a class="soft more" href="${escape(back)}">${back === '#documents' ? 'Все документы' : 'К результатам поиска'}</a>`;
  }
  function contact(item) {
    return `<article class="card record contact">
      <div><h3>${escape(item.title)}</h3>${item.head ? `<p>${escape(item.head)}</p>` : ''}</div>
      <div class="row">${item.phone ? tel(item.phone) + copy(item.phone,'Копировать номер') : ''}</div>
      <a href="#appeals" class="soft">Подать обращение</a>
    </article>`;
  }
  function select(name, label, values) {
    return `<select name="${name}" aria-label="${label}"><option value="">${label}</option>
      ${[...new Set(values.filter(Boolean))].map(v => `<option value="${escape(v)}" ${v === params.get(name) ? 'selected' : ''}>${escape(v)}</option>`).join('')}
    </select>`;
  }
  function filters() {
    if (page === 'documents') return archiveForm();
    const prompts = {
      administration: ['Вопрос, отдел или фамилия','Найдите подразделение по вопросу, названию или фамилии руководителя.'],
      residents: ['Поиск по ситуациям','Выберите ситуацию, чтобы узнать, что делать и куда обратиться.'],
      business: ['Поиск по темам','Выберите, что хотите сделать, или найдите тему по ключевым словам.']
    };
    if (prompts[page]) {
      const [label,intro] = prompts[page];
      return `<p class="resident-intro">${intro}</p>
        <form class="filters resident-search" id="filters" role="search">
          <div class="search">${magnifier}
            <input name="q" type="search" autocomplete="off" value="${escape(params.get('q'))}" aria-label="${label}" placeholder="${label}" aria-controls="results">
            <button type="reset" class="clear-search" aria-label="Очистить поиск" title="Очистить поиск">
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6L18 18M6 18L18 6"/></svg>
            </button>
          </div>
        </form>`;
    }
    const placeholder = 'Вопрос, отдел или фамилия';
    return `<form class="filters" id="filters" role="search">
      ${page !== 'news' ? `<div class="search">${magnifier}<input name="q" type="search" value="${escape(params.get('q'))}" aria-label="${placeholder}" placeholder="${placeholder}"></div>` : ''}
      ${page === 'news' ? select('topic','Все темы',news.map(i=>i.topic)) : ''}
      <button class="soft" type="reset">Сбросить</button>
    </form>`;
  }
  function empty() {
    return `<div class="card record"><h3>Ничего не найдено</h3><p>Попробуйте другое слово или сократите запрос.</p>
      <div class="row"><a href="#documents">Все документы</a><a href="#contacts">Контакты отделов</a></div></div>`;
  }
  function list(key, rows) {
    if (key === 'business') return `<div class="grid resident-grid business-grid">${rows.map(businessCard).join('')}</div>`;
    if (key === 'residents') return `<div class="grid resident-grid">${rows.map(item => residentCard(item)).join('')}</div>`;
    const template = {documents:doc,contacts:contact,news:story}[key];
    return `<div class="${key === 'news' ? 'grid' : 'stack'}">${rows.map(template).join('')}</div>`;
  }
  function filtered() {
    if (page === 'administration') return filterOffices(params.get('q') || '');
    if (page === 'documents') return filterArchive();
    const items = collections[page];
    const query = page === 'news' ? '' : params.get('q') || '';
    const topic = page === 'news' && news.some(n => n.topic === params.get('topic')) && params.get('topic');
    const intent = topicFor(query);
    const rows = page === 'business' ? businessMatches(query) : page === 'news'
      ? items.filter(item => !topic || item.topic === topic) : relatedRows(page,items,query,intent);
    const title = { residents: 'Ситуаций', business: 'Тем', contacts: 'Отделов', news: 'Новостей' }[page];
    $('#count').textContent = title + ' найдено — ' + rows.length;
    if (page === 'business') {
      $('.clear-search').hidden = !query;
      const noMatches = query.trim().length > 0 && rows.length === 0;
      $('#results').innerHTML = noMatches ? `<div class="card record">
        <h2>Ничего не найдено</h2><p>Попробуйте другой запрос, например «МСП» или «закупки».</p>
        <div class="row"><button type="reset" form="filters" class="soft">Сбросить поиск</button>
          <a href="#appeals">Подать обращение</a></div>
      </div>` : list(page,rows);
      return;
    }
    if (page === 'residents') {
      $('.clear-search').hidden = !query;
      const office = contacts.find(item => item.id === intent?.office);
      $('#results').innerHTML = rows.length ? list(page,rows) : office
        ? (intent.business ? '<p><a href="#business">Перейти в раздел «Бизнесу»</a></p>' : '') + contact(office)
        : '<p>Попробуйте другое слово или очистите поиск.</p>';
      if (!rows.length && office) $('#count').textContent = 'По этому вопросу можно обратиться в отдел';
      return;
    }
    $('#results').innerHTML = rows.length ? list(page, rows) : empty();
  }
  function results() {
    const query = params.get('q')?.trim() || '';
    if (!query) return '';
    const found = findAll(query).filter(([, ,rows])=>rows.length);
    return found.length ? found.map(([key,label,rows]) => `<section class="group">
      <h2>${label} (${rows.length})</h2>
      ${key === 'services' || key === 'district' ? `<div class="stack">${rows.map(i=>`<a class="card record" href="${escape(i.path)}">${escape(i.title)}</a>`).join('')}</div>` : list(key,rows)}
    </section>`).join('') : `<section class="group">${empty()}</section>`;
  }

  function phoneBlock(phone, label) {
    if (!phone) return '';
    return `<div class="office-phone">
      ${label ? `<strong>${escape(label)}</strong>` : ''}
      <div class="row">${tel(phone)}${copy(phone,'Копировать номер')}</div>
    </div>`;
  }
  function leadership() {
    const { chief, deputies, mayor } = admin;
    if (!chief || !mayor) return reception();
    return `<section class="chief card">
      <img class="chief-photo" src="assets/rodin.jpg" alt="${escape(chief.name)}" width="646" height="768">
      <div class="chief-content">
        <h2>${escape(chief.name)}</h2>
        <p>${escape(chief.role)}</p>
        ${phoneBlock(chief.phone,'Телефон приёмной')}
        <div class="row"><a class="btn" href="#administration?tab=visit">Записаться на приём</a>
          ${link(chief.url,'Страница главы администрации')}</div>
      </div>
    </section>
    <section class="group"><h2>Заместители главы администрации</h2>
      <div class="deputies">${deputies.map(person => `<article class="card panel official">
        <h3>${escape(person.name)}</h3><p>${escape(person.role)}</p>
        ${phoneBlock(person.phone,'Телефон отдела')}
        <a href="${route('contacts',{id:person.contact})}">Контакты отдела</a>
      </article>`).join('')}</div>
    </section>
    <section class="group"><h2>Глава округа и Совет депутатов</h2>
      <div class="card panel council">
        <div class="official"><h3>${escape(mayor.name)}</h3><p>${escape(mayor.role)}</p>
          ${phoneBlock(mayor.phone)}</div>
        <nav class="council-links" aria-label="Глава округа и Совет депутатов">
          ${link(mayor.url,'Страница главы округа')}
          ${link(admin.councilUrl,'Совет депутатов')}
          ${link(admin.deputiesScheduleUrl,'График приёма депутатов')}
          <a href="#documents?id=charter">Устав округа</a>
        </nav>
      </div>
    </section>`;
  }
  function officeRow(unit) {
    return `<li>
      <div>${unit.id ? `<a href="${route('contacts',{id:unit.id})}">${escape(unit.title)}</a>` : `<strong>${escape(unit.title)}</strong>`}
        ${unit.head ? `<p>${escape(unit.head)}</p>` : ''}
      </div>
      ${unit.phone ? phoneBlock(unit.phone,unit.id ? '' : 'Круглосуточно') : ''}
    </li>`;
  }
  function filterOffices(query) {
    const intent = topicFor(query);
    const groups = (admin.groups || []).map(group => ({
      title: group.title, units: group.ids.map(id => contacts.find(unit => unit.id === id)).filter(Boolean)
    }));
    groups.push({ title:'Другие подразделения и службы', units:otherUnits });
    let count = 0;
    const html = groups.map(group => {
      const rows = relatedRows('contacts',group.units,query,intent);
      count += rows.length;
      if (!rows.length) return '';
      return `<section class="office-group">
        <h2>${escape(group.title)}</h2>
        <ul class="card office-list">${rows.map(officeRow).join('')}</ul>
        ${rows.some(unit => !unit.phone) ? `<p class="office-note">Если отдельный номер не указан, позвоните в общую приёмную по телефону ${tel('+7 (40144) 2-22-35')}.</p>` : ''}
      </section>`;
    }).join('');
    $('.clear-search').hidden = !query;
    $('#count').textContent = 'Подразделений и служб найдено — ' + count;
    $('#results').innerHTML = html || '<p>Попробуйте другую фамилию или тему. Если нужна помощь, позвоните в общую приёмную.</p>';
  }
  function structure() {
    return `<div class="structure">
      ${filters()}
      <div class="row structure-links">
        ${link(admin.structureUrl,'Полная структура на официальном сайте')}
        ${link(admin.contactsUrl,'Официальный справочник')}
        <a href="tel:+74014422235">Общая приёмная</a>
      </div>
      <p id="count" role="status"></p><div id="results"></div>
      ${reception()}
    </div>`;
  }
  function visitDetails() {
    return `<h2>Личный приём главы администрации</h2>
      <p class="visit-time">${escape(visit.schedule)}</p>
      <div class="visit-address"><strong>Место приёма</strong><p>${escape(visit.address)}</p>
        ${copy(visit.address,'Копировать адрес')}</div>
      ${phoneBlock(visit.phone,'Предварительная запись по телефону')}
      ${link(visit.url,'График приёма на официальном сайте')}`;
  }
  function administration() {
    const tabs = [
      ['', 'Руководство', leadership],
      ['structure', 'Структура', structure],
      ['visit', 'Личный приём', () => `<div class="columns visit-page">
        <section class="card panel visit-main">
          <img class="visit-icon" src="assets/admin-calendar.svg" alt="">
          ${visitDetails()}
        </section>
        <aside class="card panel visit-links">
          <h2>Обращения граждан</h2>
          <a class="btn" href="#appeals">Подать обращение</a>
          ${link(admin.deputiesScheduleUrl,'График приёма депутатов')}
        </aside>
      </div>`]
    ];
    const active = tabs.find(([key]) => key === params.get('tab')) || tabs[0];
    return `<nav class="tabs admin-tabs" aria-label="Разделы администрации">
      ${tabs.map(([key,label]) => `<a class="soft" href="${route('administration',{tab:key})}" ${active[0]===key?'aria-current="page"':''}>${label}</a>`).join('')}
    </nav>${active[2]()}`;
  }
  const appealFields = [
    { id:'name', label:'Имя', max:100 },
    { id:'email', label:'Электронная почта', max:254 },
    { id:'subject', label:'Тема обращения', max:180, hint:'Например, не горит фонарь' },
    { id:'place', label:'Место', max:240, hint:'Населённый пункт, улица или ориентир', optional:true },
    { id:'message', label:'Текст обращения', max:5000, hint:'Опишите ситуацию, когда она возникла и какая помощь нужна.' }
  ];
  function appealField({id,label,max,hint,optional}) {
    const key = 'appeal-' + id;
    const attrs = `id="${key}" maxlength="${max}" ${optional ? '' : 'required'}
      aria-describedby="${hint ? key + '-hint ' : ''}${key}-error"`;
    return `<div class="appeal-field">
      <label for="${key}">${label}${optional ? ' <span>(необязательно)</span>' : ''}</label>
      ${hint ? `<small id="${key}-hint">${hint}</small>` : ''}
      ${id === 'message' ? `<textarea ${attrs} rows="5"></textarea>` :
        `<input ${attrs} type="${id === 'email' ? 'email' : 'text'}">`}
      <small class="appeal-error" id="${key}-error" hidden></small>
    </div>`;
  }
  function onlineAppeal() {
    // Без имён полей и сериализации. До завершения данные остаются только в этой форме.
    return `<div class="appeal-demo">
      <h2 tabindex="-1" id="appeal-title">Электронное обращение</h2>
      <p class="appeal-note" id="appeal-note"><strong>Демонстрационная форма.</strong> Используйте вымышленные данные. Сайт ничего не сохраняет и не передаёт в администрацию.</p>
      <form id="appeal-form" autocomplete="off" spellcheck="false" novalidate aria-labelledby="appeal-title" aria-describedby="appeal-note">
        <div class="appeal-pair">${appealFields.slice(0,2).map(appealField).join('')}</div>
        ${appealFields.slice(2).map(appealField).join('')}
        <div class="appeal-field">
          <label for="appeal-file">Вложение <span>(необязательно)</span></label>
          <small id="appeal-file-hint">Выберите один файл. В предпросмотре будет только его название.</small>
          <input type="file" id="appeal-file" aria-describedby="appeal-file-hint">
          <button type="button" class="copy" id="appeal-remove" hidden>Убрать файл</button>
        </div>
        <button class="btn" type="submit">Предпросмотр</button>
      </form>
      <div id="appeal-review" hidden></div>
    </div>`;
  }
  function validateAppeal(field) {
    const value = field.value.trim();
    const error = $('#' + field.id + '-error');
    let text = '';
    if (!value && field.required) {
      text = {
        'appeal-name':'Укажите имя.',
        'appeal-email':'Укажите электронную почту.',
        'appeal-subject':'Напишите тему обращения.',
        'appeal-message':'Опишите ваш вопрос.'
      }[field.id];
    } else if (field.type === 'email' && (field.validity.typeMismatch || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))) {
      text = 'Проверьте адрес почты, например name@example.com.';
    }
    error.textContent = text;
    error.hidden = !text;
    if (text) field.setAttribute('aria-invalid','true');
    else field.removeAttribute('aria-invalid');
    return !text;
  }
  function showAppealStep(title) {
    const heading = $('#appeal-title');
    heading.textContent = title;
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start'});
  }
  function previewAppeal(form) {
    const fields = appealFields.map(({id}) => $('#appeal-' + id));
    const errors = fields.filter(field => !validateAppeal(field));
    if (errors.length) {
      errors[0].focus();
      return;
    }
    const file = $('#appeal-file').files[0];
    const review = $('#appeal-review');
    review.innerHTML = `<dl>
      ${fields.map((field,i) => `<dt>${appealFields[i].label}</dt><dd>${escape(field.value.trim() || 'Не указано')}</dd>`).join('')}
      ${file ? `<dt>Вложение</dt><dd>${escape(file.name)}</dd>` : ''}
      </dl>
      <div class="row">
        <button type="button" class="soft" id="appeal-edit">Изменить</button>
        <button type="button" class="btn" id="appeal-send">Отправить в деморежиме</button>
      </div>`;
    form.hidden = true;
    review.hidden = false;
    showAppealStep('Проверьте обращение');
  }
  function appealAction(id) {
    if (id === 'appeal-remove') {
      $('#appeal-file').value = '';
      $('#appeal-remove').hidden = true;
      $('#appeal-file').focus();
    } else if (id === 'appeal-edit') {
      const review = $('#appeal-review');
      review.hidden = true;
      review.replaceChildren();
      $('#appeal-form').hidden = false;
      showAppealStep('Электронное обращение');
    } else if (id === 'appeal-send') {
      $('.appeal-demo').innerHTML = `<h2 tabindex="-1" id="appeal-title">Демонстрация завершена</h2>
        <p>Обращение не отправлено и не зарегистрировано в администрации. Ответ не поступит. Поля формы очищены.</p>
        <button type="button" class="soft" id="appeal-new">Заполнить заново</button>`;
      showAppealStep('Демонстрация завершена');
    } else if (id === 'appeal-new') {
      $('.appeal-demo').outerHTML = onlineAppeal();
      showAppealStep('Электронное обращение');
    }
  }
  function appeals() {
    const modes = { online:'Онлайн', visit:'Личный приём', post:'Почтой' };
    const mode = Object.hasOwn(modes,params.get('via')) ? params.get('via') : 'online';
    const panels = {
      online: onlineAppeal(),
      visit: visitDetails(),
      post: `<h2>Письменное обращение</h2>
        <p>Укажите адресата, свои фамилию, имя и отчество (при наличии), почтовый адрес с индексом для ответа.</p>
        <p>Опишите вопрос, приложите копии документов при необходимости. Поставьте дату и подпись.</p>
        <strong>Адрес для отправки</strong><p>${escape(address)}</p>${copy(address,'Копировать адрес')}`
    };
    return `<nav class="tabs" aria-label="Способ обращения">
      ${Object.entries(modes).map(([id,title])=>`<a class="soft" href="#appeals?via=${id}" ${mode===id ? 'aria-current="page"' : ''}>${title}</a>`).join('')}
    </nav><div class="columns"><section class="card panel">${panels[mode]}</section>${reception()}</div>`;
  }
  function reception() {
    return `<aside class="card panel reception"><h2>Общая приёмная</h2>
      <div class="row">${tel('+7 (40144) 2-22-35')}${copy('+7 (40144) 2-22-35','Копировать номер')}</div>
      <a href="mailto:admnesterov@gov39.ru">admnesterov@gov39.ru</a>
      <p>${escape(address)}</p>
      ${page === 'contacts' ? link(admin.contactsUrl || 'https://admnesterov.ru/?page_id=23','Официальный справочник') : '<a href="#contacts">Контакты отделов</a>'}
    </aside>`;
  }
  function section() {
    const item = collections[page]?.find(i => i.id === params.get('id'));
    if (item && page === 'documents') return documentPage(item);
    const heading = item && ['news','residents','business'].includes(page) ? item.title : pages[page];
    const parent = page === 'business' && params.get('from') !== 'search' ? route(page,{q:params.get('q')}) : '#' + page;
    const crumbs = `<nav class="crumbs" aria-label="Путь к странице"><a href="#home">Главная</a>
      ${item ? `<a href="${escape(parent)}">${pages[page]}</a>` : ''}</nav>`;
    let body;
    if (item && page === 'business') {
      body = businessGuide(item);
    } else if (item && page === 'residents') {
      body = residentGuide(item);
    } else if (item && page === 'news') {
      body = `<article class="card panel article">${meta(item)}
        ${item.image ? `<img src="${escape(item.image)}" alt="">` : ''}
        <p>${escape(item.summary)}</p>${link(item.url,'Читать на официальном сайте','btn')}</article>`;
    } else if (item) {
      body = list(page,[item]) + `<a class="soft more" href="#${page}">${page==='contacts'?'Все отделы':'Все документы'}</a>`;
    } else if (page === 'district') {
      body = district.html(params);
    } else if (page === 'administration') {
      body = administration();
    } else if (page === 'appeals') {
      body = appeals();
    } else if (page === 'search') {
      body = globalSearch(params.get('q') || '') + results();
    } else {
      body = filters() + '<p id="count" role="status"></p><div id="results"></div>';
      if (page === 'residents') body += residentHelp();
    }
    const source = page === 'contacts' ? reception() : '';
    return `${crumbs}<h1>${escape(heading)}</h1>${body}${source}`;
  }
  function setMenu(open) {
    if (open && toggle.hidden) return;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded',String(open));
    if (open) menu.scrollTop = 0;
  }
  let headerWidth;
  function layoutHeader() {
    const active = document.activeElement;
    const focusInMenu = active === toggle || menu.contains(active) || primary.contains(active);
    setMenu(false);
    // У шапки один набор ссылок. Сначала проверяем, помещается ли он в строке.
    toggle.hidden = true;
    primary.hidden = false;
    if (menu.childElementCount) primary.append(...menu.children);
    headerWidth = bar.clientWidth;
    const compact = !primary.offsetWidth || bar.scrollWidth > headerWidth ||
      primary.scrollWidth > primary.clientWidth || [...primary.children].some(a => !a.offsetWidth);
    if (compact) {
      primary.hidden = true;
      menu.append(...primary.children);
      toggle.hidden = false;
    }
    if (focusInMenu) {
      const current = primary.querySelector('[aria-current]') || primary.firstElementChild;
      const target = compact ? toggle : primary.contains(active) ? active : current;
      target.focus({preventScroll:true});
    }
  }
  function setVision(enabled) {
    document.documentElement.classList.toggle('accessible',enabled);
    vision.setAttribute('aria-pressed',String(enabled));
    vision.title = enabled ? 'Вернуть обычную версию' : 'Версия для слабовидящих';
    layoutHeader();
  }
  function message(text) {
    clearTimeout(noticeTimer);
    $('#notice').textContent = text;
    noticeTimer = setTimeout(()=> { $('#notice').textContent = ''; },3000);
  }
  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement('textarea');
      const original = document.activeElement;
      field.value = value;
      field.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.append(field);
      field.select();
      let done = false;
      try { done = document.execCommand('copy'); } catch {}
      field.remove();
      original?.focus({preventScroll:true});
      if (!done) { window.prompt('Скопируйте текст вручную',value); return; }
    }
    message('Скопировано в буфер обмена');
  }
  // В истории только идентификатор. Одинаковые адреса могут иметь разные
  // запросы и позиции. Снимки существуют лишь в памяти открытой страницы.
  const views = new Map();
  let activeEntry, nextEntry = 0;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function rememberView() {
    if (!activeEntry) return;
    const view = { y:window.scrollY };
    if (page === 'home' || page === 'search') view.search = $('#global input').value;
    if (page === 'documents' && $('#doc-options')) view.expanded = !$('#doc-options').hidden;
    if (page === 'district' && $('.map-find input')) {
      view.place = $('.map-find input').value;
      view.listTop = $('.place-list').scrollTop;
    }
    views.set(activeEntry,view);
  }
  function restoreView(entry,view) {
    if (view.search !== undefined && $('#global input')) $('#global input').value = view.search;
    if (view.expanded !== undefined && $('#doc-options')) {
      $('#doc-options').hidden = !view.expanded;
      $('#doc-toggle').setAttribute('aria-expanded',String(view.expanded));
    }
    if (view.place !== undefined && $('.map-find input')) {
      const input = $('.map-find input');
      if (view.place) {
        input.value = view.place;
        input.dispatchEvent(new Event('input'));
      }
      $('.place-list').scrollTop = view.listTop;
    }
    window.scrollTo(0,view.y);
    // После обхода истории браузер ещё может изменить прокрутку.
    requestAnimationFrame(()=>{
      if (activeEntry === entry && window.scrollY !== view.y) window.scrollTo(0,view.y);
    });
  }
  function navigate(focus = true) {
    let entry = history.state?.nesterovEntry;
    // Одному переходу по фрагменту могут соответствовать оба события.
    if (entry && entry === activeEntry) return;
    rememberView();
    const saved = views.get(entry);
    if (!saved) {
      entry = performance.timeOrigin + ':' + (++nextEntry);
      history.replaceState({nesterovEntry:entry},'');
    }
    activeEntry = entry;
    render(focus);
    if (saved) restoreView(entry,saved);
  }
  function render(focus = true) {
    setMenu(false);
    const [name,query] = location.hash.slice(1).split('?');
    page = Object.hasOwn(pages,name) ? name : 'home';
    params = new URLSearchParams(query);
    if (page === 'district' && district.updateMap(params)) return;
    district.unmount();
    main.innerHTML = page === 'home' ? home() : section();
    if ($('#filters')) filtered();
    document.querySelectorAll('header nav a').forEach(el => {
      if (el.hash === '#' + page) el.setAttribute('aria-current','page');
      else el.removeAttribute('aria-current');
    });
    const h1 = $('h1');
    const activeTab = (page === 'administration' || page === 'district') && $('.tabs [aria-current]');
    const title = activeTab ? activeTab.textContent + ' — ' + pages[page] : h1.textContent;
    document.title = page === 'home' ? pages.home : title + ' — Нестеровский округ';
    if (focus) {
      h1.tabIndex = -1;
      (activeTab || h1).focus({preventScroll:true});
      window.scrollTo(0,0);
    }
    if (page === 'district') district.mount(params);
  }
  function updateFilters(values) {
    const hash = route(page, page === 'administration' ? { tab:'structure', q:values.q } : values);
    history.replaceState(history.state,'',hash);
    params = new URLSearchParams(hash.split('?')[1]);
    filtered();
  }
  function zoomDocument(percent) {
    const zoom = Math.max(100,Math.min(300,percent));
    $('#doc-dialog img').style.width = zoom + '%';
    $('#doc-zoom-value').textContent = zoom + '%';
    $('[data-zoom-doc="-1"]').disabled = zoom === 100;
    $('[data-zoom-doc="1"]').disabled = zoom === 300;
  }
  main.addEventListener('click',e=>{
    if (page === 'appeals') return appealAction(e.target.closest('button')?.id);
    if (page !== 'documents') return;
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.id === 'doc-toggle') {
      const options = $('#doc-options');
      options.hidden = !options.hidden;
      btn.setAttribute('aria-expanded',String(!options.hidden));
    } else if (btn.id === 'doc-enlarge') {
      const dialog = $('#doc-dialog');
      dialog.showModal();
      zoomDocument(window.matchMedia('(max-width: 600px)').matches ? 175 : 100);
      $('.zoom-view').scrollTo(0,0);
    } else if (btn.id === 'doc-close') {
      $('#doc-dialog').close();
    } else if (btn.dataset.zoomDoc) {
      zoomDocument(parseInt($('#doc-zoom-value').textContent,10) + 25 * Number(btn.dataset.zoomDoc));
    }
  });
  // В HTML версии 4 ссылки на новый раздел ещё нет.
  document.querySelectorAll('header .primary, footer nav').forEach(nav => {
    if (nav.querySelector('a[href="#business"]')) return;
    const businessLink = document.createElement('a');
    businessLink.href = '#business';
    businessLink.textContent = pages.business;
    nav.querySelector('a[href="#district"]')?.after(businessLink);
  });
  // В уже открытой вкладке могла сохраниться разметка предыдущей версии.
  if (!primary.querySelector('a[href="#home"]')) {
    const homeLink = document.createElement('a');
    homeLink.href = '#home';
    homeLink.textContent = 'Главная';
    primary.prepend(homeLink);
  }
  menu.replaceChildren();
  menu.setAttribute('aria-label','Основные разделы');
  const searchButton = $('#site-search') || document.createElement('button');
  searchButton.id = 'site-search';
  searchButton.type = 'button';
  searchButton.className = 'soft';
  searchButton.title = pages.search;
  searchButton.setAttribute('aria-label',pages.search);
  searchButton.innerHTML = magnifier;
  if (!searchButton.isConnected) vision.before(searchButton);
  searchButton.addEventListener('click',()=>{
    setMenu(false);
    if (page !== 'home' && page !== 'search') {
      // Синхронный фокус в обработчике нажатия открывает клавиатуру на телефоне.
      history.pushState(null,'','#search');
      navigate(false);
      window.scrollTo(0,0);
    }
    $('#global input').focus();
  });
  window.addEventListener('resize',layoutHeader);
  // При переходе на длинную страницу полоса прокрутки может сузить шапку.
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      if (bar.clientWidth !== headerWidth) layoutHeader();
    }).observe(bar);
  }
  document.fonts?.ready.then(layoutHeader);
  toggle.addEventListener('click',()=>setMenu(menu.hidden));
  vision.addEventListener('click',()=>{
    const enabled = vision.getAttribute('aria-pressed') !== 'true';
    setVision(enabled);
    try { localStorage.setItem('nesterov-accessible',String(enabled)); } catch {}
    message(enabled ? 'Версия для слабовидящих включена' : 'Обычная версия включена');
  });
  document.addEventListener('click',e=>{
    if (!toggle.contains(e.target)) setMenu(false);
    const btn = e.target.closest('[data-copy]');
    if (btn) copyText(btn.dataset.copy);
    if (!e.target.closest('#global') && $('#suggestions')) $('#suggestions').hidden = true;
    const a = e.target.closest('a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if ($('#appeal-form') && (a.hash === '#appeals' || a.hash === '#appeals?via=online')) {
      e.preventDefault();
      showAppealStep($('#appeal-title').textContent);
    } else if (a.matches('.skip')) {
      e.preventDefault();
      main.focus();
      main.scrollIntoView();
    } else if (a.hash && a.hash === location.hash && a.getAttribute('href').startsWith('#')) {
      e.preventDefault();
      render();
    }
  });
  document.addEventListener('focusin',e=>{
    if (!e.target.closest('#menu, #toggle')) setMenu(false);
    if (!e.target.closest('#global') && $('#suggestions')) $('#suggestions').hidden = true;
  });
  document.addEventListener('keydown',e=>{
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); return; }
    if (!e.target.closest('#global')) return;
    const box = $('#suggestions');
    const input = $('#global input');
    if (e.key === 'Escape' && !box.hidden) {
      e.preventDefault();
      box.hidden = true;
      input.focus();
    } else if (['ArrowDown','ArrowUp'].includes(e.key)) {
      if (box.hidden) suggestions(input.value);
      if (box.hidden) return;
      e.preventDefault();
      const options = [input,...box.querySelectorAll('a')];
      const index = options.indexOf(document.activeElement);
      options[(index + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length].focus();
    }
  });
  main.addEventListener('input',e=>{
    if (e.target.closest('#appeal-form')) {
      if (e.target.id === 'appeal-file') $('#appeal-remove').hidden = !e.target.files.length;
      else if (e.target.hasAttribute('aria-invalid')) validateAppeal(e.target);
      return;
    }
    if (e.target.matches('#global input')) suggestions(e.target.value);
    if (e.target.closest('#filters')) updateFilters(Object.fromEntries(new FormData($('#filters'))));
  });
  main.addEventListener('reset',e=>{
    if (e.target.id !== 'filters') return;
    e.preventDefault();
    for (const field of e.target.querySelectorAll('select,input')) {
      if (field.type === 'radio') field.checked = field.value === '';
      else field.value = '';
    }
    updateFilters({});
    e.target.elements[0].focus();
  });
  main.addEventListener('submit',e=>{
    e.preventDefault();
    if (e.target.id === 'appeal-form') return previewAppeal(e.target);
    if (e.target.id === 'global') {
      const hash = route('search',{q:e.target.elements.q.value.trim()});
      if (hash === location.hash) render();
      else location.hash = hash;
    }
  });
  window.addEventListener('popstate',()=>navigate());
  window.addEventListener('hashchange',()=>navigate());
  window.addEventListener('pagehide',()=>{
    // Удаляем введённые данные до помещения страницы в кеш переходов браузера.
    if ($('#appeal-form')) $('.appeal-demo').outerHTML = onlineAppeal();
  });
  main.addEventListener('error', event => {
    if (event.target.matches('#doc-enlarge img')) {
      const preview = event.target.closest('.doc-preview');
      preview.hidden = true;
      preview.closest('.doc-page').classList.add('no-preview');
    }
    if (event.target.matches('.story img, .article img, .resident-card img, .chief-photo, .visit-icon, .district-image')) event.target.hidden = true;
  }, true);
  let accessible = false;
  try { accessible = localStorage.getItem('nesterov-accessible') === 'true'; } catch {}
  setVision(accessible);
  navigate(false);
})();

