var API_URL = 'https://primenet-server-production.up.railway.app/api/orders';

var translations = {
  bg: {
    page_title: "PrimeNet Developers — Уебсайт за бизнеса за 3 дни",
    nav_why: "Защо избират нас",
    nav_pricing: "Цени",
    nav_faq: "Въпроси",
    nav_contact: "Контакти",
    hero_title: "Уебсайт за бизнеса<br><span>за 3 дни</span>",
    hero_s1: "Фиксирана цена €199 / €399",
    hero_s2: "Старт за 3 дни",
    hero_s3: "Проверка за сигурност + одит",
    hero_s4: "Домейнът, сайтът и достъпите са ваши",
    hero_desc: "Лендинг или уебсайт, който приема заявки и принадлежи изцяло на вас. <span>Структура, текстове, дизайн — за 3 дни. €199 или €399. Фиксирана цена.</span>",
    hero_btn1: "Калкулирай сайт за 15 минути ↗",
    hero_btn2: "Виж тарифите ↓",
    trust_1: "⊕ Модерна уеб разработка",
    trust_2: "⊕ Договор и фактура за фирми",
    trust_3: "⊕ Плащане 50/50",
    trust_4: "⊕ Проверка за сигурност преди старт",
    adv_label: "<span>⊕</span> Защо избират нас",
    adv_title: "Резултат във всеки проект благодарение на <span class=\"muted\">дизайна и функционалността</span>",
    chat_back: "‹ Чатове",
    chat_name: "Александър",
    chat_status: "онлайн",
    chat_avatar: "А",
    chat_day: "Днес",
    chat_input: "Съобщение",
    adv_statement: "<span>Без излишни приказки — само резултат.</span> Обмислен дизайн и инструменти, които улесняват работата.",
    stat1_suffix: " мин",
    stat1_title: "Отговаряме до 15 минути",
    stat1_desc: "Бързо обсъждаме задачата, даваме конкретна оферта и определяме стъпките за старт без чакане.",
    stat2_suffix: " дни",
    stat2_title: "До старта на сайта с PrimeNet Developers",
    stat2_desc: "Готов сайт за 3 дни без сложни брифове и абонаменти. Старт с 50% от сумата, останалото — след готовност.",
    price_label: "<span>⊕</span> Прозрачни цени",
    price_title: "Цени",
    p_deliv_label: "Срок за изпълнение",
    p1_name: "Старт",
    p1_desc: "Лендинг за една услуга или продукт. Всичко необходимо за първите ви заявки.",
    p1_val: "€199 <small>/проект</small>",
    p1_scope: "1 страница · до 7 секции",
    p1_f1: "Индивидуален дизайн, структура и текстове",
    p1_f2: "Мобилна версия и базово SEO",
    p1_f3: "Форма → директен прием на заявки",
    p1_f4: "Базова аналитика",
    p1_f5: "Проверка за сигурност + одит",
    p1_f6: "Домейн, хостинг и достъпи на ваше име",
    p1_f7: "14 дни корекции след старт",
    p1_deliv_val: "3–4 работни дни",
    p1_btn: "Избери Старт — €199",
    p2_name: "Развитие",
    p2_badge: "Препоръчано",
    p2_desc: "За бизнес с реклама — повече страници, форми и аналитика.",
    p2_val: "€399 <small>/проект</small>",
    p2_scope: "До 12 секции или до 3 страници",
    p2_f1: "Всичко от план «Старт» в разширен обем",
    p2_f2: "Структура, текстове и индивидуален дизайн",
    p2_f3: "До 2 форми + 1 интерактивен елемент",
    p2_f4: "Директни заявки и аналитика на събития",
    p2_f5: "Проверка за сигурност + одит",
    p2_f6: "Домейнът и всички достъпи са ваши",
    p2_f7: "21 дни корекции след старт",
    p2_deliv_val: "3–4 работни дни",
    p2_btn: "Избери Развитие — €399",
    p3_name: "Проект",
    p3_desc: "Онлайн магазин, специални функции или сложни интеграции. Съгласуваме цената и обема преди старта.",
    p3_val: "По оценка",
    p3_scope: "Обем според вашата задача",
    p3_f1: "Обсъждане на заданието и структурата",
    p3_f2: "Индивидуална оценка на обема",
    p3_f3: "Интеграции спрямо бизнес процесите ви",
    p3_f4: "Проверка за сигурност + одит",
    p3_f5: "Домейнът и всички достъпи са ваши",
    p3_f6: "Договор с фиксирана цена и срокове",
    p3_f7: "План за поддръжка след старта",
    p3_deliv_val: "По съгласуван график",
    p3_btn: "Обсъди проекта",
    pricing_addons: "Допълнително: страница — €50 · втори език — €100 · плащане в сайта — €80 · логотип — €100 · одит на съществуващ сайт — €99 · SEO — €75. Редизайн на лендинг — €300. Онлайн магазин — индивидуална оценка.",
    faq_title: "Въпроси",
    faq_sub: "Отговори на всичко, което трябва да знаете за работата с нас.",
    faq_q1: "На кого принадлежат сайтът, домейнът и хостингът?",
    faq_a1: "На вас. Регистрираме домейна и хостинга на ваше име и ви предаваме сайта заедно с всички достъпи.",
    faq_q2: "Може ли да се плати на части?",
    faq_a2: "Да: 50% преди старта и 50% след като сайтът е готов и одобрен от вас.",
    faq_q3: "Какво включват корекциите след старта?",
    faq_a3: "14 дни корекции в базовия пакет и 21 дни в разширения: прецизиране на текстове, снимки и детайли по дизайна.",
    contact_title: "Да обсъдим вашия проект",
    contact_sub: "Разкажете ни за вашата задача — ще предложим решение и ще определим следващите стъпки за 15 минути.",
    form_title: "Калкулираме вашия сайт за 15 минути",
    form_name_label: "Вашето име*",
    form_name_ph: "Александър",
    form_contact_label: "Телефон*",
    form_contact_ph: "+359... или email@example.com",
    form_email_label: "Имейл*",
    form_email_ph: "name@example.com",
    form_plan_label: "Формат на сайта",
    form_details_label: "Детайли за проекта",
    form_details_ph: "Опишете накратко вашата ниша, цели или пожелания...",
    opt1_title: "Старт",
    opt1_sub: "Лендинг за вашия бизнес",
    opt2_title: "Развитие",
    opt2_sub: "Повече страници и възможности",
    opt3_title: "Помогнете ми да избера",
    opt3_sub: "Ще подберем решение за вашата задача",
    form_submit: "Изпрати запитване",
    form_sending: "Изпращане...",
    form_status: "Запитването е прието! Ще се свържем с вас възможно най-скоро.",
    form_error: "Грешка при изпращане. Моля, проверете връзката със сървъра и опитайте отново.",
    footer_copy: "© 2026 PrimeNet Developers. Всички права запазени.",
    footer_tag: "Изработка на сайтове за бизнеса за 3 дни",
    chat_messages: [
      { type: 'in', text: 'Здравейте! Трябва ми уебсайт за стартиране на реклама.' },
      { type: 'out', text: 'Здравейте! Каква е вашата сфера и кога планирате старт?' },
      { type: 'in', text: 'Дизайн студио. Искаме да стартираме още тази седмица.' },
      { type: 'out', text: 'Ще го направим за 3 дни. Ще настроим моментален прием на заявки.' },
      { type: 'in', text: 'Супер! Започваме днес.' }
    ]
  },

  ru: {
    page_title: "PrimeNet Developers — Сайт для бизнеса за 3 дня",
    nav_why: "Почему выбирают нас",
    nav_pricing: "Цены",
    nav_faq: "Вопросы",
    nav_contact: "Контакты",
    hero_title: "Сайт для бизнеса<br><span>за 3 дни</span>",
    hero_s1: "Фиксированная цена €199 / €399",
    hero_s2: "Запуск за 3 дни",
    hero_s3: "Проверка безопасности + отчёт",
    hero_s4: "Домен, сайт и доступы — ваши",
    hero_desc: "Лендинг или сайт, который принимает заявки и принадлежит вам. <span>Структура, тексты, дизайн — за 3 дня. €199 или €399. Цена фиксированная.</span>",
    hero_btn1: "Рассчитать сайт за 15 минут ↗",
    hero_btn2: "Смотреть тарифы ↓",
    trust_1: "⊕ Современная веб-разработка",
    trust_2: "⊕ Договор и счёт для бизнеса",
    trust_3: "⊕ Оплата 50/50",
    trust_4: "⊕ Проверка безопасности перед запуском",
    adv_label: "<span>⊕</span> Почему выбирают нас",
    adv_title: "Результат в каждом проекте благодаря <span class=\"muted\">дизайну и функциональности</span>",
    chat_back: "‹ Чаты",
    chat_name: "Александр",
    chat_status: "в сети",
    chat_avatar: "А",
    chat_day: "Сегодня",
    chat_input: "Сообщение",
    adv_statement: "<span>Без лишних слов — только результат.</span> Продуманный дизайн и инструменты, которые упрощают работу.",
    stat1_suffix: " мин",
    stat1_title: "Отвечаем в течение 15 минут",
    stat1_desc: "Быстро обсуждаем задачу, даём конкретное предложение и фиксируем шаги запуска без лишнего ожидания.",
    stat2_suffix: " дня",
    stat2_title: "До запуска сайта с PrimeNet Developers",
    stat2_desc: "Готовый сайт за 3 дня без сложных брифов и подписок. Старт от 50% суммы, остаток — после готовности.",
    price_label: "<span>⊕</span> Прозрачные цены",
    price_title: "Стоимость",
    p_deliv_label: "Срок выполнения",
    p1_name: "Старт",
    p1_desc: "Лендинг для одной услуги или продукта. Всё, чтобы получать первые заявки.",
    p1_val: "€199 <small>/проект</small>",
    p1_scope: "1 страница · до 7 блоков",
    p1_f1: "Индивидуальный дизайн, структура и тексты",
    p1_f2: "Мобильная версия и базовое SEO",
    p1_f3: "Форма → прямой приём заявок",
    p1_f4: "Базовая аналитика",
    p1_f5: "Проверка безопасности + отчёт",
    p1_f6: "Домен, хостинг и доступы на ваше имя",
    p1_f7: "14 дней правок после запуска",
    p1_deliv_val: "3–4 рабочих дня",
    p1_btn: "Выбрать Старт — €199",
    p2_name: "Развитие",
    p2_badge: "Рекомендуем",
    p2_desc: "Для бизнеса с рекламой — больше страниц, формы и аналитика.",
    p2_val: "€399 <small>/проект</small>",
    p2_scope: "До 12 блоков или до 3 страниц",
    p2_f1: "Всё из тарифа «Старт» в расширенном объёме",
    p2_f2: "Структура, тексты и индивидуальный дизайн",
    p2_f3: "До 2 форм + 1 интерактивный элемент",
    p2_f4: "Быстрые заявки и аналитика событий",
    p2_f5: "Проверка безопасности + отчёт",
    p2_f6: "Домен и все доступы — ваши",
    p2_f7: "21 день правок после запуска",
    p2_deliv_val: "3–4 рабочих дня",
    p2_btn: "Выбрать Развитие — €399",
    p3_name: "Проект",
    p3_desc: "Магазин, особые функции или сложные интеграции. Согласуем цену и объём до старта.",
    p3_val: "По оценке",
    p3_scope: "Объём под вашу задачу",
    p3_f1: "Обсуждение задачи и структуры",
    p3_f2: "Индивидуальная оценка объёма",
    p3_f3: "Интеграции под ваши бизнес-процессы",
    p3_f4: "Проверка безопасности + отчёт",
    p3_f5: "Домейн и все доступы — ваши",
    p3_f6: "Договор с ценой и сроками",
    p3_f7: "План поддержки после запуска",
    p3_deliv_val: "По согласованному плану",
    p3_btn: "Обсудить задачу",
    pricing_addons: "Дополнительно: страница — €50 · второй язык — €100 · оплата на сайте — €80 · логотип — €100 · проверка текущего сайта — €99 · SEO — €75. Редизайн лендинга — €300. Интернет-магазин — отдельная оценка.",
    faq_title: "Вопросы",
    faq_sub: "Ответы на всё, что нужно знать о сотрудничестве с нами.",
    faq_q1: "Кому принадлежит сайт, домен и хостинг?",
    faq_a1: "Вам. Домен и хостинг оформляем на ваше имя, передаём сайт и все доступы.",
    faq_q2: "Можно ли оплатить частями?",
    faq_a2: "Да: 50% перед стартом, 50% после готовности и согласования сайта.",
    faq_q3: "Что входит в правки после запуска?",
    faq_a3: "14 дней правок в базовом пакете и 21 день в расширенном: уточнение текстов, фото и деталей дизайна.",
    contact_title: "Обсудим ваш проект",
    contact_sub: "Расскажите о своей задаче — мы предложим решение и определим следующие шаги за 15 минут.",
    form_title: "Рассчитаем ваш сайт за 15 минут",
    form_name_label: "Ваше имя*",
    form_name_ph: "Александр",
    form_contact_label: "Телефон*",
    form_contact_ph: "+359... или email@example.com",
    form_email_label: "Ваш Email*",
    form_email_ph: "name@example.com",
    form_plan_label: "Формат сайта",
    form_details_label: "Детали проекта",
    form_details_ph: "Кратко опишите вашу нишу, задачи или пожелания...",
    opt1_title: "Старт",
    opt1_sub: "Лендинг для вашего бизнеса",
    opt2_title: "Развитие",
    opt2_sub: "Больше страниц и возможностей",
    opt3_title: "Помогите выбрать",
    opt3_sub: "Подберём решение под вашу задачу",
    form_submit: "Отправить заявку",
    form_sending: "Отправка...",
    form_status: "Заявка принята! Мы свяжемся с вами в ближайшее время.",
    form_error: "Ошибка отправки. Проверьте соединение с сервером и попробуйте снова.",
    footer_copy: "© 2026 PrimeNet Developers. Все права защищены.",
    footer_tag: "Разработка сайтов для бизнеса за 3 дня",
    chat_messages: [
      { type: 'in', text: 'Привет! Нужен сайт для запуска рекламы.' },
      { type: 'out', text: 'Здравствуйте! Какое у вас направление и когда планируете старт?' },
      { type: 'in', text: 'Студия дизайна. Хотим запуститься уже на этой неделе.' },
      { type: 'out', text: 'Сделаем за 3 дня. Настроим моментальный приём заявок.' },
      { type: 'in', text: 'Супер! Начинаем сегодня.' }
    ]
  },

  en: {
    page_title: "PrimeNet Developers — Business Website in 3 Days",
    nav_why: "Why Choose Us",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    hero_title: "Business Website<br><span>in 3 Days</span>",
    hero_s1: "Fixed price €199 / €399",
    hero_s2: "Launch in 3 days",
    hero_s3: "Security check + audit report",
    hero_s4: "Domain, website & access are yours",
    hero_desc: "A landing page or website that captures leads and belongs to you. <span>Structure, copy, design — in 3 days. €199 or €399. Fixed price.</span>",
    hero_btn1: "Get an Estimate in 15 Mins ↗",
    hero_btn2: "View Pricing ↓",
    trust_1: "⊕ Modern Web Development",
    trust_2: "⊕ Contract & Business Invoice",
    trust_3: "⊕ 50/50 Payment Split",
    trust_4: "⊕ Pre-launch Security Audit",
    adv_label: "<span>⊕</span> Why Choose Us",
    adv_title: "Results in every project driven by <span class=\"muted\">design and functionality</span>",
    chat_back: "‹ Chats",
    chat_name: "Alexander",
    chat_status: "online",
    chat_avatar: "A",
    chat_day: "Today",
    chat_input: "Message",
    adv_statement: "<span>No fluff — just results.</span> Thoughtful design and tools that streamline your workflow.",
    stat1_suffix: " min",
    stat1_title: "Reply within 15 minutes",
    stat1_desc: "We quickly review your goal, give a clear quote, and outline launch steps without delay.",
    stat2_suffix: " days",
    stat2_title: "To Launch Your Site with PrimeNet Developers",
    stat2_desc: "A ready website in 3 days without complex briefs or subscriptions. Start with 50%, pay the rest upon completion.",
    price_label: "<span>⊕</span> Transparent Pricing",
    price_title: "Pricing",
    p_deliv_label: "Delivery time",
    p1_name: "Start",
    p1_desc: "A landing page for a single service or product. Everything you need to start getting leads.",
    p1_val: "€199 <small>/project</small>",
    p1_scope: "1 page · up to 7 sections",
    p1_f1: "Custom design, structure & copywriting",
    p1_f2: "Mobile responsive & basic SEO",
    p1_f3: "Lead form → instant lead notifications",
    p1_f4: "Basic analytics integration",
    p1_f5: "Security check + audit report",
    p1_f6: "Domain, hosting & credentials in your name",
    p1_f7: "14 days of post-launch revisions",
    p1_deliv_val: "3–4 business days",
    p1_btn: "Choose Start — €199",
    p2_name: "Growth",
    p2_badge: "Recommended",
    p2_desc: "For active advertisers — more pages, custom forms, and event tracking.",
    p2_val: "€399 <small>/project</small>",
    p2_scope: "Up to 12 sections or up to 3 pages",
    p2_f1: "Everything in Start, expanded",
    p2_f2: "Custom structure, copy & tailored design",
    p2_f3: "Up to 2 forms + 1 interactive widget",
    p2_f4: "Instant leads & conversion event tracking",
    p2_f5: "Security check + audit report",
    p2_f6: "Domain & full access belong to you",
    p2_f7: "21 days of post-launch revisions",
    p2_deliv_val: "3–4 business days",
    p2_btn: "Choose Growth — €399",
    p3_name: "Custom",
    p3_desc: "E-commerce, custom features, or complex integrations. Scope and price agreed upfront.",
    p3_val: "Custom Quote",
    p3_scope: "Tailored to your requirements",
    p3_f1: "Discovery & architecture planning",
    p3_f2: "Custom scope estimation",
    p3_f3: "Custom workflow & API integrations",
    p3_f4: "Security check + audit report",
    p3_f5: "Domain & full access belong to you",
    p3_f6: "Fixed-price & timeline contract",
    p3_f7: "Post-launch support plan",
    p3_deliv_val: "Per agreed schedule",
    p3_btn: "Discuss Your Project",
    pricing_addons: "Add-ons: extra page — €50 · second language — €100 · on-site payments — €80 · logo — €100 · existing site audit — €99 · SEO — €75. Landing redesign — €300. E-commerce — custom quote.",
    faq_title: "FAQ",
    faq_sub: "Everything you need to know about working with us.",
    faq_q1: "Who owns the website, domain, and hosting?",
    faq_a1: "You do. We register the domain and hosting in your name and hand over full source code and credentials.",
    faq_q2: "Can I pay in installments?",
    faq_a2: "Yes: 50% upfront before we start, and 50% once the website is completed and approved.",
    faq_q3: "What is included in post-launch revisions?",
    faq_a3: "14 days of revisions in the Start plan and 21 days in Growth: fine-tuning copy, images, and design details.",
    contact_title: "Let's Discuss Your Project",
    contact_sub: "Tell us about your goals — we'll propose a solution and outline the next steps within 15 minutes.",
    form_title: "Get Your Website Estimate in 15 Minutes",
    form_name_label: "Your Name*",
    form_name_ph: "Alexander",
    form_contact_label: "Phone*",
    form_contact_ph: "+359... or email@example.com",
    form_email_label: "Your Email*",
    form_email_ph: "name@example.com",
    form_plan_label: "Website Format",
    form_details_label: "Project Details",
    form_details_ph: "Briefly describe your niche, goals, or requirements...",
    opt1_title: "Start",
    opt1_sub: "Landing page for your business",
    opt2_title: "Growth",
    opt2_sub: "More pages and features",
    opt3_title: "Help me choose",
    opt3_sub: "We'll find the right solution for your task",
    form_submit: "Send Request",
    form_sending: "Sending...",
    form_status: "Request received! We will get back to you shortly.",
    form_error: "Failed to send request. Please check your connection to the server and try again.",
    footer_copy: "© 2026 PrimeNet Developers. All rights reserved.",
    footer_tag: "Business Website Development in 3 Days",
    chat_messages: [
      { type: 'in', text: 'Hi! We need a website to launch our ad campaign.' },
      { type: 'out', text: 'Hello! What is your industry and when do you plan to launch?' },
      { type: 'in', text: 'Design studio. We want to go live this week.' },
      { type: 'out', text: 'We will build it in 3 days with instant lead notifications.' },
      { type: 'in', text: 'Awesome! Let\'s start today.' }
    ]
  }
};

var currentLang = 'bg';
var selectedFormatEnum = 'CHOICE';
var msgIdx = 0;
var chatStarted = false;
var chatTimer = null;

function resetAndPlayChat() {
  var chatBox = document.getElementById('chatMessages');
  if (!chatBox) return;
  clearTimeout(chatTimer);
  var dict = translations[currentLang];
  chatBox.innerHTML = '<div class="chat-day" data-i18n="chat_day">' + dict.chat_day + '</div>';
  msgIdx = 0;
  playChat();
}

function playChat() {
  var chatBox = document.getElementById('chatMessages');
  if (!chatBox) return;
  var dict = translations[currentLang];
  var messages = dict.chat_messages;

  if (msgIdx >= messages.length) {
    chatTimer = setTimeout(resetAndPlayChat, 4000);
    return;
  }

  var item = messages[msgIdx];
  var div = document.createElement('div');
  div.className = 'msg ' + item.type;
  div.textContent = item.text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
  msgIdx++;
  chatTimer = setTimeout(playChat, 1300);
}

window.setPriceTab = function(index) {
  document.querySelectorAll('.pricing-tab').forEach(function(tab) {
    tab.classList.toggle('active', +tab.getAttribute('data-price-tab') === index);
  });
  document.querySelectorAll('[data-plan-card]').forEach(function(card) {
    card.classList.toggle('mobile-active', +card.getAttribute('data-plan-card') === index);
  });
};

function selectPlanOption(formatEnum) {
  var validFormats = ['BASIC', 'PRO', 'CHOICE'];
  if (validFormats.indexOf(formatEnum) === -1) {
    formatEnum = 'CHOICE';
  }
  selectedFormatEnum = formatEnum;

  var dict = translations[currentLang];
  var planSelect = document.getElementById('planSelect');
  var planInput = document.getElementById('planInput');
  var csTitle = document.getElementById('csSelectedTitle');
  var csSub = document.getElementById('csSelectedSub');

  var map = {
    BASIC: { titleKey: 'opt1_title', subKey: 'opt1_sub' },
    PRO: { titleKey: 'opt2_title', subKey: 'opt2_sub' },
    CHOICE: { titleKey: 'opt3_title', subKey: 'opt3_sub' }
  };

  var info = map[formatEnum];

  if (csTitle && csSub && dict) {
    csTitle.setAttribute('data-i18n', info.titleKey);
    csSub.setAttribute('data-i18n', info.subKey);
    csTitle.textContent = dict[info.titleKey];
    csSub.textContent = dict[info.subKey];
  }

  if (planInput) {
    planInput.value = formatEnum;
  }

  document.querySelectorAll('.cs-option').forEach(function(opt) {
    opt.classList.toggle('selected', opt.getAttribute('data-plan') === formatEnum);
  });

  if (planSelect) {
    planSelect.classList.remove('open');
  }
}

window.setLang = function(lang) {
  var dict = translations[lang];
  if (!dict) return;
  currentLang = lang;

  document.documentElement.lang = lang;
  document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  var replyCounter = document.getElementById('replyCounter');
  if (replyCounter) {
    replyCounter.dataset.suffix = dict.stat1_suffix;
    var rVal = replyCounter.dataset.done ? replyCounter.dataset.target : '0';
    replyCounter.textContent = rVal + dict.stat1_suffix;
  }

  var daysCounter = document.getElementById('daysCounter');
  if (daysCounter) {
    daysCounter.dataset.suffix = dict.stat2_suffix;
    var val = daysCounter.dataset.done ? daysCounter.dataset.target : '0';
    daysCounter.textContent = val + dict.stat2_suffix;
  }

  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  selectPlanOption(selectedFormatEnum);

  if (chatStarted) {
    resetAndPlayChat();
  }
};

(function initApp() {
  var menuBtn = document.getElementById('menuBtn');
  var menuOverlay = document.getElementById('menuOverlay');

  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener('click', function() {
      menuBtn.classList.toggle('active');
      menuOverlay.classList.toggle('open');
    });

    menuOverlay.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        menuBtn.classList.remove('active');
        menuOverlay.classList.remove('open');
      });
    });
  }

  var planSelect = document.getElementById('planSelect');
  var planTrigger = document.getElementById('planTrigger');

  if (planSelect && planTrigger) {
    planTrigger.addEventListener('click', function(e) {
      e.stopPropagation();
      planSelect.classList.toggle('open');
    });

    document.querySelectorAll('.cs-option').forEach(function(opt) {
      opt.addEventListener('click', function() {
        selectPlanOption(opt.getAttribute('data-plan'));
      });
    });

    document.addEventListener('click', function(e) {
      if (!planSelect.contains(e.target)) {
        planSelect.classList.remove('open');
      }
    });
  }

  document.querySelectorAll('[data-select-plan]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      selectPlanOption(btn.getAttribute('data-select-plan'));
    });
  });

  var advSection = document.getElementById('advantages');
  if (advSection) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          if (!chatStarted) {
            chatStarted = true;
            playChat();
          }
          document.querySelectorAll('[data-target]').forEach(function(el) {
            if (el.dataset.done) return;
            el.dataset.done = 'true';
            var target = +el.dataset.target;
            var current = 0;
            var step = Math.max(1, Math.ceil(target / 30));
            var timer = setInterval(function() {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              var suffix = el.dataset.suffix || '';
              el.textContent = current + suffix;
            }, 35);
          });
        }
      });
    }, { threshold: 0.25 });

    observer.observe(advSection);
  }

  var leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      var form = e.target;
      var dict = translations[currentLang];
      var submitBtn = document.getElementById('submitBtn');
      var statusEl = document.getElementById('formStatus');

      var payload = {
        fullName: form.elements.fullName ? form.elements.fullName.value.trim() : '',
        phone: form.elements.phone ? form.elements.phone.value.trim() : '',
        email: form.elements.email ? form.elements.email.value.trim() : '',
        format: form.elements.format ? form.elements.format.value : selectedFormatEnum,
        details: form.elements.details ? form.elements.details.value.trim() : ''
      };

      if (statusEl) {
        statusEl.style.display = 'none';
        statusEl.classList.remove('error');
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = dict.form_sending;
      }

      try {
        var response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }

        if (statusEl) {
          statusEl.textContent = dict.form_status;
          statusEl.classList.remove('error');
          statusEl.style.display = 'block';
        }
        form.reset();
        selectPlanOption('CHOICE');
      } catch (err) {
        console.error('Order submission error:', err);
        if (statusEl) {
          statusEl.textContent = dict.form_error;
          statusEl.classList.add('error');
          statusEl.style.display = 'block';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = dict.form_submit;
        }
      }
    });
  }

  window.setLang('bg');
})();