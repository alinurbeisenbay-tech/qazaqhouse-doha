"use strict";
/* Qazaq House Doha — site logic. Content lives in data.js. */

/* ====== Interface text ====== */
const UI = {
  en:{home:"Qazaq House, home",mainNav:"Main",navEvents:"Events",navCourses:"Classes",navClubs:"Clubs",navAbout:"About",navPhotos:"Photos",navVisit:"Contact",
    heroTitle:"A Kazakh home in Doha",heroLede:"Arabic, Kazakh and Maths classes, speaking and reading clubs, quizzes and community evenings for families in Qatar.",
    ctaEvents:"See upcoming events",ctaCourses:"Class timetable",register:"Register",join:"Join the club",
    upTitle:"Coming up",upIntro:"Our next events. Register online in under a minute, and we’ll confirm your place on WhatsApp.",
    coursesTitle:"Classes",coursesIntro:"Weekly classes at Qazaq House. Choose a subject to see its timetable and sign up.",
    clubsTitle:"Clubs",clubsIntro:"Regular get-togethers to practise Kazakh, read together and have fun.",
    freq:{weekly:"Every week",biweekly:"Every two weeks",monthly:"Monthly",twice:"Twice a month"},nextSession:"Next meeting",datesTba:"Dates are announced on Instagram",datesTbaJoin:"Join and we’ll message you before each meeting.",
    calTitle:"Event calendar",calIntro:"Upcoming events and club meetings. Tap one to register.",
    eventsEmpty:"New events are announced on Instagram. Check back soon.",
    chooseCourse:"Choose a class",chooseYear:"Choose school year",showAll:"Show more",showLess:"Show fewer events",
    schedule:"Weekly timetable",today:"Today",aboutTitle:"About Qazaq House",dirTitle:"What we do",galleryTitle:"From our events",
    visitTitle:"Visit us",visitText:"Come to a class or an event, or message us with any question.",maps:"Open in Google Maps",
    address:"Address",hours:"Opening hours",defaultAddress:"Doha, Qatar",venue:"Venue",timeTba:"Time to be announced",
    free:"Free",onRequest:"Price on request",per:{month:"per month",term:"per term",lesson:"per lesson",course:"per course"},
    close:"Close",fName:"Full name",fPhone:"WhatsApp number",fEmail:"Email (optional)",fPeople:"Number of people",fPlayers:"Number of players",fTeam:"Team name (optional)",
    fAttendee:"Who is attending? (each child’s name and school year)",
    fNote:"Note (optional)",fNotePh:"Preferred times, or any question",fSubmit:"Send registration",fSending:"Sending…",fWa:"Send registration on WhatsApp",
    fHelp:"We’ll confirm your place on WhatsApp.",fHelpWa:"WhatsApp opens with your details filled in. Tap send, and we’ll confirm your place.",
    fErr:"Add your name and a WhatsApp number we can reach.",fNetErr:"We couldn’t send your registration. Check your connection and try again, or send it on WhatsApp.",
    okTitle:"You’re registered!",okText:n=>`Thanks! We’ve got your registration for ${n}. We’ll message you on WhatsApp to confirm.`,okClose:"Done",okWa:"Message us on WhatsApp",
    waJob:n=>`Hello Qazaq House! I’d like to apply for the ${n} position.`,waHello:(t,d)=>`Hello Qazaq House! I’d like to register for ${t}${d?" on "+d:""}.`,waName:"Name",waPhone:"Phone",waEmail:"Email",waPeople:"People",waTeam:"Team",waAttending:"Attending",waNote:"Note",
    partnersTitle:"Our partners",navJobs:"Careers",jobsTitle:"Join our team",jobsIntro:"We’re growing and looking for people who love Kazakh culture.",apply:"Apply",hiring:"We’re hiring",fAbout:"About you and your experience",fAboutPh:"Your experience, and when you could teach",fPlan:"Lessons per week",okTextJob:n=>`Thanks for applying for ${n}! We’ll contact you on WhatsApp.`,quoteTr:"“If there is no people to call you their own, where would the hero come from who calls the people his own?”",title:"Qazaq House Doha — Kazakh cultural center"},
  kk:{home:"Qazaq House, басты бет",mainNav:"Мәзір",navEvents:"Іс-шаралар",navCourses:"Сабақтар",navClubs:"Клубтар",navAbout:"Біз туралы",navPhotos:"Фотолар",navVisit:"Байланыс",
    heroTitle:"Дохадағы қазақ үйі",heroLede:"Қатардағы отбасыларға арналған араб, қазақ тілі және математика сабақтары, сөйлесу және кітап клубтары, квиздер мен қауымдастық кештері.",
    ctaEvents:"Алдағы іс-шаралар",ctaCourses:"Сабақ кестесі",register:"Тіркелу",join:"Клубқа қосылу",
    upTitle:"Алдағы іс-шаралар",upIntro:"Жақын арадағы іс-шаралар. Бір минутта онлайн тіркеліңіз, орныңызды WhatsApp арқылы растаймыз.",
    coursesTitle:"Сабақтар",coursesIntro:"Qazaq House-тағы апта сайынғы сабақтар. Кестесін көріп, жазылу үшін пәнді таңдаңыз.",
    clubsTitle:"Клубтар",clubsIntro:"Қазақша сөйлесуге, бірге кітап оқуға және көңілді уақыт өткізуге арналған тұрақты кездесулер.",
    freq:{weekly:"Апта сайын",biweekly:"Екі апта сайын",monthly:"Ай сайын",twice:"Айына екі рет"},nextSession:"Келесі кездесу",datesTba:"Күндері Instagram-да жарияланады",datesTbaJoin:"Қосылыңыз, әр кездесу алдында хабарлаймыз.",
    calTitle:"Іс-шаралар күнтізбесі",calIntro:"Алдағы іс-шаралар мен клуб кездесулері. Тіркелу үшін біреуін басыңыз.",
    eventsEmpty:"Жаңа іс-шаралар Instagram-да жарияланады. Жақында қайта кіріп көріңіз.",
    chooseCourse:"Сабақты таңдаңыз",chooseYear:"Оқу жылын таңдаңыз",showAll:"Тағы көрсету",showLess:"Азырақ көрсету",
    schedule:"Апталық кесте",today:"Бүгін",aboutTitle:"Qazaq House туралы",dirTitle:"Даму бағыттары",galleryTitle:"Іс-шараларымыздан",
    visitTitle:"Бізге келіңіз",visitText:"Сабаққа не іс-шараға келіңіз немесе кез келген сұрағыңызды жазыңыз.",maps:"Google Maps-та ашу",
    address:"Мекенжай",hours:"Жұмыс уақыты",defaultAddress:"Доха, Қатар",venue:"Өтетін орны",timeTba:"Уақыты кейін хабарланады",
    free:"Тегін",onRequest:"Бағасын сұраңыз",per:{month:"айына",term:"тоқсанына",lesson:"сабағына",course:"курсқа"},
    close:"Жабу",fName:"Аты-жөніңіз",fPhone:"WhatsApp нөміріңіз",fEmail:"Email (міндетті емес)",fPeople:"Адам саны",fPlayers:"Ойыншылар саны",fTeam:"Команда атауы (міндетті емес)",
    fAttendee:"Кім қатысады? (әр баланың аты және сыныбы)",
    fNote:"Ескертпе (міндетті емес)",fNotePh:"Ыңғайлы уақыт немесе сұрағыңыз",fSubmit:"Тіркелу",fSending:"Жіберіліп жатыр…",fWa:"WhatsApp арқылы жіберу",
    fHelp:"Орныңызды WhatsApp арқылы растаймыз.",fHelpWa:"WhatsApp деректеріңізбен ашылады. «Жіберу» батырмасын басыңыз, біз орныңызды растаймыз.",
    fErr:"Атыңыз бен WhatsApp нөміріңізді жазыңыз.",fNetErr:"Өтінішіңізді жібере алмадық. Интернетті тексеріп, қайталап көріңіз немесе WhatsApp арқылы жіберіңіз.",
    okTitle:"Сіз тіркелдіңіз!",okText:n=>`Рақмет! «${n}» бойынша өтінішіңізді алдық. Растау үшін WhatsApp арқылы жазамыз.`,okClose:"Дайын",okWa:"WhatsApp-қа жазу",
    waJob:n=>`Сәлеметсіз бе, Qazaq House! «${n}» қызметіне өтініш бергім келеді.`,waHello:(t,d)=>`Сәлеметсіз бе, Qazaq House! Тіркелгім келеді: ${t}${d?", "+d:""}.`,waName:"Аты-жөні",waPhone:"Телефон",waEmail:"Email",waPeople:"Адам саны",waTeam:"Команда",waAttending:"Қатысушы",waNote:"Ескертпе",
    partnersTitle:"Демеушілеріміз",navJobs:"Жұмыс",jobsTitle:"Бізге қосылыңыз",jobsIntro:"Біз өсіп келеміз және қазақ мәдениетін сүйетін адамдарды іздейміз.",apply:"Өтініш беру",hiring:"Жұмысқа шақырамыз",fAbout:"Өзіңіз және тәжірибеңіз туралы",fAboutPh:"Тәжірибеңіз және қашан сабақ бере аласыз",fPlan:"Аптасына неше сабақ",okTextJob:n=>`«${n}» бойынша өтінішіңізге рақмет! WhatsApp арқылы хабарласамыз.`,quoteTr:"",title:"Qazaq House Doha — қазақ мәдени орталығы"},
  ru:{home:"Qazaq House, главная",mainNav:"Меню",navEvents:"Мероприятия",navCourses:"Занятия",navClubs:"Клубы",navAbout:"О нас",navPhotos:"Фото",navVisit:"Контакты",
    heroTitle:"Казахский дом в Дохе",heroLede:"Занятия по арабскому, казахскому и математике, разговорный и книжный клубы, квизы и вечера для казахских семей в Катаре.",
    ctaEvents:"Ближайшие мероприятия",ctaCourses:"Расписание занятий",register:"Записаться",join:"Вступить в клуб",
    upTitle:"Скоро",upIntro:"Ближайшие мероприятия. Запишитесь онлайн за минуту — мы подтвердим место в WhatsApp.",
    coursesTitle:"Занятия",coursesIntro:"Еженедельные занятия в Qazaq House. Выберите предмет, чтобы увидеть расписание и записаться.",
    clubsTitle:"Клубы",clubsIntro:"Регулярные встречи, чтобы практиковать казахский, читать вместе и весело проводить время.",
    freq:{weekly:"Каждую неделю",biweekly:"Раз в две недели",monthly:"Раз в месяц",twice:"Два раза в месяц"},nextSession:"Следующая встреча",datesTba:"Даты объявляем в Instagram",datesTbaJoin:"Вступайте — напомним перед каждой встречей.",
    calTitle:"Календарь мероприятий",calIntro:"Ближайшие мероприятия и встречи клубов. Нажмите, чтобы записаться.",
    eventsEmpty:"Новые мероприятия мы анонсируем в Instagram. Загляните позже.",
    chooseCourse:"Выберите занятие",chooseYear:"Выберите год обучения",showAll:"Показать ещё",showLess:"Свернуть",
    schedule:"Расписание на неделю",today:"Сегодня",aboutTitle:"О Qazaq House",dirTitle:"Направления",galleryTitle:"С наших мероприятий",
    visitTitle:"Как нас найти",visitText:"Приходите на занятие или мероприятие или напишите нам с любым вопросом.",maps:"Открыть в Google Maps",
    address:"Адрес",hours:"Часы работы",defaultAddress:"Доха, Катар",venue:"Место",timeTba:"Время сообщим позже",
    free:"Бесплатно",onRequest:"Цена по запросу",per:{month:"в месяц",term:"за четверть",lesson:"за урок",course:"за курс"},
    close:"Закрыть",fName:"Имя и фамилия",fPhone:"Номер WhatsApp",fEmail:"Email (необязательно)",fPeople:"Количество человек",fPlayers:"Количество игроков",fTeam:"Название команды (необязательно)",
    fAttendee:"Кто будет заниматься? (имя и класс каждого ребёнка)",
    fNote:"Комментарий (необязательно)",fNotePh:"Удобное время или ваш вопрос",fSubmit:"Отправить заявку",fSending:"Отправляем…",fWa:"Отправить заявку в WhatsApp",
    fHelp:"Мы подтвердим ваше место в WhatsApp.",fHelpWa:"Откроется WhatsApp с вашими данными. Нажмите «Отправить», и мы подтвердим ваше место.",
    fErr:"Укажите имя и номер WhatsApp.",fNetErr:"Не удалось отправить заявку. Проверьте интернет и попробуйте снова или отправьте её в WhatsApp.",
    okTitle:"Вы записаны!",okText:n=>`Спасибо! Мы получили вашу заявку: «${n}». Напишем вам в WhatsApp для подтверждения.`,okClose:"Готово",okWa:"Написать в WhatsApp",
    waJob:n=>`Здравствуйте, Qazaq House! Хочу откликнуться на вакансию «${n}».`,waHello:(t,d)=>`Здравствуйте, Qazaq House! Хочу записаться: ${t}${d?", "+d:""}.`,waName:"Имя",waPhone:"Телефон",waEmail:"Email",waPeople:"Количество",waTeam:"Команда",waAttending:"Кто",waNote:"Комментарий",
    partnersTitle:"Наши партнёры",navJobs:"Вакансии",jobsTitle:"Присоединяйтесь к команде",jobsIntro:"Мы растём и ищем людей, которые любят казахскую культуру.",apply:"Откликнуться",hiring:"Мы ищем",fAbout:"О себе и вашем опыте",fAboutPh:"Ваш опыт и когда вы можете вести занятия",fPlan:"Занятий в неделю",okTextJob:n=>`Спасибо за отклик на вакансию «${n}»! Мы свяжемся с вами в WhatsApp.`,quoteTr:"«Если нет народа, который назовёт тебя своим, откуда взяться герою, который назовёт народ своим?»",title:"Qazaq House Doha — казахский культурный центр"}
};
/* Groups, time options, questions & feedback */
Object.assign(UI.en,{chooseGroup:"Choose a group",groupsOf:"Groups",and:" & ",fSlot:"Choose a group",
  fbTitle:"Questions and feedback",fbIntro:"Ask us anything, share an idea, or tell us how we’re doing. We read every message.",
  fbKind:"What would you like to send?",fbQuestion:"Question",fbSuggestion:"Suggestion",fbReview:"Review",
  fbRating:"Your rating (optional)",fbStar:n=>`${n} out of 5`,fbMsgQuestion:"Your question",fbMsgSuggestion:"Your suggestion",fbMsgReview:"Your review",
  fbName:"Your name (optional)",fbContact:"WhatsApp or email",fbContactOpt:"WhatsApp or email (optional)",fbContactPh:"+974 5555 5555 or name@mail.com",
  fbSend:"Send",fbHelpQuestion:"We’ll reply on WhatsApp or by email.",fbHelp:"Leave a contact if you’d like a reply.",
  fbErrMsg:"Write your message first.",fbErrContact:"Add a WhatsApp number or email so we can answer.",
  fbNetErr:"We couldn’t send your message. Check your connection and try again.",
  fbOkTitle:"Thank you!",fbOkQuestion:"We’ve got your question and will reply soon.",fbOk:"We’ve got your message. Thank you for helping us grow.",
  fbAgain:"Send another",fbCta:"Ask a question",waFb:k=>`Hello Qazaq House! ${k}:`});
Object.assign(UI.kk,{chooseGroup:"Топты таңдаңыз",groupsOf:"Топтар",and:" және ",fSlot:"Топты таңдаңыз",
  fbTitle:"Сұрақтар мен пікірлер",fbIntro:"Сұрағыңызды қойыңыз, ұсыныс айтыңыз немесе пікіріңізбен бөлісіңіз. Әр хатты оқимыз.",
  fbKind:"Не жібергіңіз келеді?",fbQuestion:"Сұрақ",fbSuggestion:"Ұсыныс",fbReview:"Пікір",
  fbRating:"Бағаңыз (міндетті емес)",fbStar:n=>`5-тен ${n}`,fbMsgQuestion:"Сұрағыңыз",fbMsgSuggestion:"Ұсынысыңыз",fbMsgReview:"Пікіріңіз",
  fbName:"Атыңыз (міндетті емес)",fbContact:"WhatsApp немесе email",fbContactOpt:"WhatsApp немесе email (міндетті емес)",fbContactPh:"+974 5555 5555 немесе name@mail.com",
  fbSend:"Жіберу",fbHelpQuestion:"WhatsApp немесе email арқылы жауап береміз.",fbHelp:"Жауап алғыңыз келсе, байланыс қалдырыңыз.",
  fbErrMsg:"Алдымен хабарламаңызды жазыңыз.",fbErrContact:"Жауап беру үшін WhatsApp нөмірін немесе email қалдырыңыз.",
  fbNetErr:"Хабарлама жіберілмеді. Интернетті тексеріп, қайталап көріңіз.",
  fbOkTitle:"Рақмет!",fbOkQuestion:"Сұрағыңызды алдық, жақын арада жауап береміз.",fbOk:"Хабарламаңызды алдық. Дамуымызға көмектескеніңізге рақмет.",
  fbAgain:"Тағы жіберу",fbCta:"Сұрақ қою",waFb:k=>`Сәлеметсіз бе, Qazaq House! ${k}:`});
Object.assign(UI.ru,{chooseGroup:"Выберите группу",groupsOf:"Группы",and:" и ",fSlot:"Выберите группу",
  fbTitle:"Вопросы и отзывы",fbIntro:"Задайте вопрос, предложите идею или оставьте отзыв. Мы читаем каждое сообщение.",
  fbKind:"Что вы хотите отправить?",fbQuestion:"Вопрос",fbSuggestion:"Предложение",fbReview:"Отзыв",
  fbRating:"Ваша оценка (необязательно)",fbStar:n=>`${n} из 5`,fbMsgQuestion:"Ваш вопрос",fbMsgSuggestion:"Ваше предложение",fbMsgReview:"Ваш отзыв",
  fbName:"Ваше имя (необязательно)",fbContact:"WhatsApp или email",fbContactOpt:"WhatsApp или email (необязательно)",fbContactPh:"+974 5555 5555 или name@mail.com",
  fbSend:"Отправить",fbHelpQuestion:"Ответим в WhatsApp или по email.",fbHelp:"Оставьте контакт, если хотите получить ответ.",
  fbErrMsg:"Сначала напишите сообщение.",fbErrContact:"Укажите WhatsApp или email, чтобы мы могли ответить.",
  fbNetErr:"Не удалось отправить сообщение. Проверьте интернет и попробуйте снова.",
  fbOkTitle:"Спасибо!",fbOkQuestion:"Мы получили ваш вопрос и скоро ответим.",fbOk:"Мы получили ваше сообщение. Спасибо, что помогаете нам становиться лучше.",
  fbAgain:"Отправить ещё",fbCta:"Задать вопрос",waFb:k=>`Здравствуйте, Qazaq House! ${k}:`});

const ICONS={
  culture:'<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="18" cy="33" rx="10" ry="11"/><circle cx="18" cy="33" r="2.5"/><path d="M24 25 L40 7"/><path d="M37 5 l5 5"/></svg>',
  community:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="14" r="5"/><circle cx="11" cy="19" r="4"/><circle cx="37" cy="19" r="4"/><path d="M14 40c0-6 4.5-11 10-11s10 5 10 11"/><path d="M4 38c0-5 3-8.5 7-8.5 2 0 3.6.8 4.8 2"/><path d="M44 38c0-5-3-8.5-7-8.5-2 0-3.6.8-4.8 2"/></svg>',
  personal:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 42h10v-9h10v-9h10v-9h6"/><path d="M30 6h12v12"/><path d="M42 6L28 20"/></svg>',
  professional:'<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="15" width="36" height="25" rx="4"/><path d="M18 15v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4"/><path d="M6 26h36"/><path d="M22 26v4h4v-4"/></svg>',
  cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  tag:'<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>'
};
let SQN=0;const shanyraq=()=>{const n=++SQN;return '<svg viewBox="-100 -100 200 200" aria-hidden="true"><defs><clipPath id="sqc'+n+'"><ellipse rx="75.2" ry="88.8"/></clipPath><mask id="sqm'+n+'" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200"><rect x="-100" y="-100" width="200" height="200" fill="#fff"/><g fill="none" stroke="#000" stroke-width="20"><circle cx="-115.4" cy="134.4" r="164.5"/><circle cx="-104.7" cy="149.5" r="199.4"/><circle cx="-92" cy="158.7" r="230.6"/></g></mask></defs><g fill="none" stroke="#D6B276" stroke-width="12" clip-path="url(#sqc'+n+')"><g mask="url(#sqm'+n+')"><circle cx="115.4" cy="134.4" r="164.5"/><circle cx="104.7" cy="149.5" r="199.4"/><circle cx="92" cy="158.7" r="230.6"/></g><circle cx="-115.4" cy="134.4" r="164.5"/><circle cx="-104.7" cy="149.5" r="199.4"/><circle cx="-92" cy="158.7" r="230.6"/></g><path fill="#D6B276" fill-rule="evenodd" d="M100 0A100 100 0 1 1-100 0A100 100 0 1 1 100 0ZM72.2 0A72.2 85.8 0 1 0-72.2 0A72.2 85.8 0 1 0 72.2 0Z"/></svg>';};
const DAYS={en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  kk:["Жексенбі","Дүйсенбі","Сейсенбі","Сәрсенбі","Бейсенбі","Жұма","Сенбі"],
  ru:["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"]};
const DSHORT={en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],kk:["Жс","Дс","Сс","Ср","Бс","Жм","Сн"],ru:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"]};
const MON={en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
  kk:["қаң","ақп","нау","сәу","мам","мау","шіл","там","қыр","қаз","қар","жел"],
  ru:["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"]};
const MONFULL={kk:["қаңтар","ақпан","наурыз","сәуір","мамыр","маусым","шілде","тамыз","қыркүйек","қазан","қараша","желтоқсан"],
  ru:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"]};
const MHEAD={en:["January","February","March","April","May","June","July","August","September","October","November","December"],
  kk:["Қаңтар","Ақпан","Наурыз","Сәуір","Мамыр","Маусым","Шілде","Тамыз","Қыркүйек","Қазан","Қараша","Желтоқсан"],
  ru:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"]};
const CATS={sport:"#0E7490",culture:"#C2410C",games:"#15803D",learn:"#6D28D9",family:"#DB2777",clubs:"#12449A"};
const CATN={en:{all:"All",sport:"Sport",culture:"Culture & holidays",games:"Games",learn:"Talks & learning",family:"Kids & family",clubs:"Clubs"},
  kk:{all:"Барлығы",sport:"Спорт",culture:"Мәдениет пен мерекелер",games:"Ойындар",learn:"Кездесулер мен білім",family:"Балалар мен отбасы",clubs:"Клубтар"},
  ru:{all:"Все",sport:"Спорт",culture:"Культура и праздники",games:"Игры",learn:"Встречи и обучение",family:"Дети и семья",clubs:"Клубы"}};

/* ====== Helpers ====== */
let LANG="en";
function pickLang(){
  try{const s=localStorage.getItem("qh-lang");if(s&&UI[s])return s;}catch(e){}
  const n=(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase();
  if(n.startsWith("kk"))return "kk";if(n.startsWith("ru"))return "ru";return "en";
}
const t=k=>UI[LANG][k]!=null?UI[LANG][k]:UI.en[k];
const L=v=>v&&typeof v==="object"?(v[LANG]||v.en||""):(v||"");
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>{const p=s.split("-").map(Number);return new Date(p[0],p[1]-1,p[2]);};
const todayD=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate());};
const t12=s=>{const p=s.split(":").map(Number);return {n:(p[0]%12||12)+(p[1]?":"+pad(p[1]):""),ap:p[0]<12?"am":"pm"};};
function range(a,b){
  if(!a)return "";
  if(LANG!=="en")return b?a+"–"+b:a;
  const x=t12(a);if(!b)return x.n+" "+x.ap;const y=t12(b);
  return x.ap===y.ap?`${x.n}–${y.n} ${y.ap}`:`${x.n} ${x.ap}–${y.n} ${y.ap}`;
}
const inLang=(l,f)=>{const o=LANG;LANG=l;try{return f();}finally{LANG=o;}};
const gname=g=>g?(typeof g.name==="object"?(g.name.en||""):(g.name||"")):"";
/* Sessions grouped by time: [{days:[d…], start, end}] */
function byTime(ss){const out=[];ss.forEach(x=>{const k=out.find(o=>o.start===x.start&&o.end===x.end);k?k.days.push(x.day):out.push({days:[x.day],start:x.start,end:x.end});});return out;}
const slotText=(sl,short)=>byTime(sl.sessions).map(o=>o.days.map(d=>(short?DSHORT:DAYS)[LANG][d]).join(t("and"))+" "+range(o.start,o.end)).join(", ");
const slotPlan=(c,sl)=>plans(c)[sl&&sl.plan!=null?sl.plan:0];
const plans=c=>c.prices&&c.prices.length?c.prices:[{amount:c.price,per:c.per}];
const planText=x=>(L(x.label)?L(x.label)+": ":"")+price(x.amount,x.per);
function price(p,per){
  if(p===0)return t("free");if(p==null)return t("onRequest");
  const amt=p.toLocaleString("en-US")+" QAR",u=per?(t("per")[per]||""):"";
  if(!u)return amt;return LANG==="kk"?u+" "+amt:amt+" "+u;
}
function fmt(s){const d=parse(s);const day=DAYS[LANG][d.getDay()];
  if(LANG==="en")return day+", "+d.getDate()+" "+MON.en[d.getMonth()];
  return d.getDate()+" "+MONFULL[LANG][d.getMonth()]+", "+day.toLowerCase();}
const wa=()=>String(SITE.whatsapp||"").replace(/\D/g,"");
/* Event price: one price, or separate adult / child prices */
const evPrice=e=>e.prices?{en:`Adults ${e.prices.adult} QAR · kids ${e.prices.child} QAR`,kk:`Ересектерге ${e.prices.adult} QAR · балаларға ${e.prices.child} QAR`,ru:`Взрослые ${e.prices.adult} QAR · дети ${e.prices.child} QAR`}[LANG]+(e.prices.freeUnder?{en:` · under ${e.prices.freeUnder} free`,kk:` · ${e.prices.freeUnder} жасқа дейін тегін`,ru:` · до ${e.prices.freeUnder} лет бесплатно`}[LANG]:""):e.price!=null?price(e.price):"";

/* ====== Dates ====== */
function nthWeekday(y,m,nth,wd){const first=new Date(y,m,1);const off=(wd-first.getDay()+7)%7;const d=new Date(y,m,1+off+(nth-1)*7);return d.getMonth()===m?d:null;}
function clubDates(c,months){
  const today=todayD(),out=[];
  if(c.rule&&c.rule.nth){for(let k=0;k<months;k++){const b=new Date(today.getFullYear(),today.getMonth()+k,1);
    [].concat(c.rule.nth).forEach(n=>{const d=nthWeekday(b.getFullYear(),b.getMonth(),n,c.rule.weekday);if(d&&d>=today)out.push(ymd(d));});}}
  if(c.every&&c.every.from){const end=new Date(today.getFullYear(),today.getMonth()+months,1);
    for(let d=parse(c.every.from);d<end;d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+7*(c.every.weeks||1)))if(d>=today)out.push(ymd(d));}
  (c.dates||[]).forEach(s=>{if(parse(s)>=today)out.push(s);});
  return [...new Set(out)].sort();
}
/* A club date with a topic (e.g. the book) gets it added to its title */
function withTopic(c,d,extra){
  const tp=c.topics&&c.topics[d],o=Object.assign({},c,{date:d},extra||{});
  if(tp)o.title={kk:c.title.kk+": "+tp.kk,ru:c.title.ru+": "+tp.ru,en:c.title.en+": "+tp.en};
  if(c.posters&&c.posters[d])o.poster=c.posters[d];
  return o;
}
function allItems(){
  const today=todayD(),list=[];
  SITE.clubs.forEach(c=>clubDates(c,3).forEach(d=>list.push(withTopic(c,d,{cat:"clubs",club:true}))));
  SITE.events.forEach(e=>{if(parse(e.date)>=today)list.push(Object.assign({},e));});
  return list.sort((a,b)=>(a.date+(a.start||"")).localeCompare(b.date+(b.start||"")));
}

/* ====== Render ====== */
function applyStatic(){
  document.documentElement.lang=LANG;document.title=t("title");
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.setAttribute("placeholder",t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===LANG)));
  $("#courseTabs").setAttribute("aria-label",t("chooseCourse"));
}
function render(){
  applyStatic();
  renderUpcoming();renderCourses();renderClubs();renderEvents();renderJobs();renderFb();
  $("#tagline").innerHTML=esc(L(SITE.tagline)).replace("&lt;b&gt;","<b>").replace("&lt;/b&gt;","</b>");
  $("#mv").innerHTML=SITE.about.map(([a,b])=>`<div class="mv-item"><h3>${esc(L(a))}</h3><p>${esc(L(b))}</p></div>`).join("");
  $("#dirs").innerHTML=SITE.directions.map(d=>`<div class="dir">${ICONS[d.icon]||""}<h3>${esc(L(d.title))}</h3><p>${esc(L(d.text))}</p></div>`).join("");
  $("#quoteTr").textContent=t("quoteTr");$("#quoteTr").hidden=!t("quoteTr");
  $("#partners").innerHTML=SITE.partners.length?`<span>${esc(t("partnersTitle"))}</span>${SITE.partners.map(n=>`<b>${esc(n)}</b>`).join("")}`:"";
  if(SITE.photos.length){$("#gallery").hidden=false;$("#navGallery").hidden=false;
    $("#galleryGrid").innerHTML=SITE.photos.map(p=>`<figure><img loading="lazy" src="${esc(p.src)}" alt="${esc(L(p.caption)||"Qazaq House")}">${p.caption?`<figcaption>${esc(L(p.caption))}</figcaption>`:""}</figure>`).join("");}
  const maps=SITE.mapsUrl||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(SITE.address||"Qazaq House Doha");
  const ig=String(SITE.instagram||"").replace(/^@/,"");
  $("#visitCard").innerHTML=`<div><h2 style="margin-bottom:14px">${esc(t("visitTitle"))}</h2><p style="color:var(--hero-muted);margin-bottom:24px;max-width:36ch">${esc(t("visitText"))}</p>
    <div class="vbtns"><a class="btn gold" href="${esc(maps)}" target="_blank" rel="noopener">${esc(t("maps"))}</a><a class="btn line" href="#feedback">${esc(t("fbCta"))}</a></div></div>
    <dl><div><dt>${esc(t("address"))}</dt><dd>${esc(SITE.address||t("defaultAddress"))}</dd></div>
    ${SITE.hours?`<div><dt>${esc(t("hours"))}</dt><dd>${esc(L(SITE.hours))}</dd></div>`:""}
    ${wa()?`<div><dt>WhatsApp</dt><dd><a href="https://wa.me/${wa()}" target="_blank" rel="noopener">+${wa()}</a></dd></div>`:""}
    ${ig?`<div><dt>Instagram</dt><dd><a href="https://instagram.com/${encodeURIComponent(ig)}" target="_blank" rel="noopener">@${esc(ig)}</a></dd></div>`:""}
    ${SITE.email?`<div><dt>Email</dt><dd><a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></dd></div>`:""}</dl>`;
  $("#yr").textContent=new Date().getFullYear();
}

/* Coming up: next 3 one-time events */
let UP=[];
function renderUpcoming(){
  const today=todayD();
  UP=SITE.events.filter(e=>parse(e.date)>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
  if(!UP.length){$("#upGrid").innerHTML=`<div class="empty">${esc(t("eventsEmpty"))}</div>`;return;}
  $("#upGrid").innerHTML=UP.map((e,i)=>{
    const d=parse(e.date),c=e.cat||"culture";
    const art=e.poster
      ?`<img src="${esc(e.poster)}" alt="${esc(L(e.title))}" loading="${i?"lazy":"eager"}">`
      :`<div class="gen">${shanyraq()}<span class="gk">Qazaq House</span><span class="gt">${esc(L(e.title))}</span><span class="gd">${esc(fmt(e.date))}</span></div>`;
    const days=Math.round((d-today)/864e5);
    return `<article class="up" style="--c:${CATS[c]}">
      <div class="art">${art}<span class="badge"><b>${d.getDate()}</b><small>${esc(MON[LANG][d.getMonth()])}</small></span>${days<=7?`<span class="soon">${esc(soonText(days))}</span>`:""}</div>
      <div class="body"><span class="ucat">${esc(CATN[LANG][c])}</span><h3>${esc(L(e.title))}</h3>
        <div class="meta"><span>${ICONS.cal}${esc(fmt(e.date))}${e.start?", "+esc(range(e.start,e.end)):" · "+esc(t("timeTba"))}</span>
        ${L(e.venue)?`<span>${ICONS.pin}${esc(L(e.venue))}</span>`:""}
        ${evPrice(e)?`<span>${ICONS.tag}${esc(evPrice(e))}</span>`:""}</div>
        ${L(e.description)?`<p class="desc">${esc(L(e.description))}</p>`:""}
        <div class="act">${e.closed?`<a class="btn closed" href="${esc(e.page||"#upcoming")}">${esc({en:"Registration closed",kk:"Тіркелу жабылды",ru:"Регистрация закрыта"}[LANG])}</a>`:e.page?`<a class="btn" href="${esc(e.page)}">${esc(e.waitlist?{en:"Join the waiting list",kk:"Күту тізіміне жазылу",ru:"Лист ожидания"}[LANG]:t("register"))}</a>`:`<button class="btn" data-up="${i}">${esc(t("register"))}</button>`}</div></div></article>`;}).join("");
}
function soonText(n){
  const m={en:["Today","Tomorrow",n=>`In ${n} days`],kk:["Бүгін","Ертең",n=>`${n} күннен кейін`],ru:["Сегодня","Завтра",n=>`Через ${n} дн.`]}[LANG];
  return n===0?m[0]:n===1?m[1]:m[2](n);
}

/* Clubs */
function renderClubs(){
  $("#clubGrid").innerHTML=SITE.clubs.map((c,i)=>{
    const now=new Date(),next=clubDates(c,3).find(d=>!c.start||new Date(d+"T"+c.start)>now);
    const pst=next&&c.posters&&c.posters[next];
    return `<article class="club" style="--c:${c.color||"var(--gold)"}">${pst?`<button class="cpbtn" type="button" data-club="${i}"><img class="cposter" src="${esc(pst)}" alt="${esc(L(c.title))}" loading="lazy"></button>`:""}<span class="freq">${esc(t("freq")[c.freq]||"")}</span>
      <h3>${esc(L(c.title))}</h3><p>${esc(L(c.description))}</p>
      <div class="nx">${next?`<small>${esc(t("nextSession"))}</small><b>${esc(fmt(next))}${c.start?", "+esc(range(c.start,c.end)):""}${c.price!=null?" · "+esc(price(c.price)):""}</b>${c.topics&&c.topics[next]?`<small class="topic">${esc(L(c.topics[next]))}</small>`:""}`
        :`<b>${esc(t("datesTba"))}</b><small>${esc(t("datesTbaJoin"))}</small>`}</div>
      <button class="btn" data-club="${i}">${esc(t(next?"register":"join"))}</button></article>`;}).join("");
}

/* Vacancies */
function renderJobs(){
  const v=SITE.vacancies||[];
  $("#jobs").hidden=!v.length;$("#navJobs").hidden=!v.length;$("#hiringBar").hidden=!v.length;
  if(!v.length)return;
  $("#hiringBar").innerHTML=`<span class="hb-k">${esc(t("hiring"))}:</span> ${v.map(x=>esc(L(x.title))).join(", ")} <span aria-hidden="true">→</span>`;
  $("#jobList").innerHTML=v.map((x,i)=>`<article class="job"><div class="job-ic" aria-hidden="true">${ICONS.culture}</div><div class="job-b">
    <span class="freq">${esc(t("hiring"))}</span><h3>${esc(L(x.title))}</h3><p>${esc(L(x.description))}</p>
    ${x.points&&x.points.length?`<ul>${x.points.map(p=>`<li>${esc(L(p))}</li>`).join("")}</ul>`:""}
    <button class="btn" data-job="${i}">${esc(t("apply"))}</button></div></article>`).join("");
}

/* Calendar */
let EVENTS=[],SHOWALL=false,CAT="all";
const catOf=e=>e.cat||"culture";
function renderEvents(){
  const all=allItems();
  const counts={};all.forEach(e=>{const c=catOf(e);counts[c]=(counts[c]||0)+1;});
  if(CAT!=="all"&&!counts[CAT])CAT="all";
  $("#cats").setAttribute("aria-label",CATN[LANG].all);
  $("#cats").innerHTML=[["all",all.length]].concat(Object.keys(CATS).filter(k=>counts[k]).map(k=>[k,counts[k]]))
    .map(([k,n])=>`<button class="cat" style="--c:${CATS[k]||"var(--gold)"}" aria-pressed="${CAT===k}" data-cat="${k}">${k!=="all"?"<i></i>":""}${esc(CATN[LANG][k])} <span class="n">${n}</span></button>`).join("");
  let pool=CAT==="all"?all:all.filter(e=>catOf(e)===CAT);
  if(!pool.length){EVENTS=[];$("#eventList").innerHTML=`<div class="empty">${esc(t("eventsEmpty"))}</div>`;$("#moreBtn").hidden=true;return;}
  const lim=ymd(new Date(Date.now()+60*864e5));
  const hiddenN=SHOWALL?0:pool.filter(e=>e.date>lim).length;
  if(!SHOWALL)pool=pool.filter(e=>e.date<=lim);
  EVENTS=pool;
  const meta=e=>[e.start?range(e.start,e.end):"",L(e.venue),evPrice(e)].filter(Boolean).join(" · ");
  let lastM="",html="";const yr=new Date().getFullYear();
  pool.forEach((e,j)=>{const d=parse(e.date);const m=d.getFullYear()+"-"+d.getMonth();
    if(m!==lastM){html+=`<div class="mhead">${esc(MHEAD[LANG][d.getMonth()])}${d.getFullYear()!==yr?" "+d.getFullYear():""}</div>`;lastM=m;}
    const c=catOf(e);
    html+=`<button class="erow" style="--c:${CATS[c]}" data-ev="${j}"><span class="ed"><b>${d.getDate()}</b><small>${esc(DSHORT[LANG][d.getDay()])}</small></span>
      <span class="et"><span class="ecat">${esc(CATN[LANG][c])}</span><strong>${esc(L(e.title))}</strong>${meta(e)?`<small>${esc(meta(e))}</small>`:""}</span><span class="earr" aria-hidden="true">›</span></button>`;});
  if(!pool.length)html=`<div class="empty">${esc(t("eventsEmpty"))}</div>`;
  $("#eventList").innerHTML=html;
  $("#moreBtn").hidden=!(SHOWALL||hiddenN);
  $("#moreBtn").textContent=SHOWALL?t("showLess"):t("showAll")+(hiddenN?" ("+hiddenN+")":"");
}

/* Classes */
let courseIdx=0,groupIdx=0;
function renderCourses(){
  const td=new Date().getDay();
  const ci=Math.min(courseIdx,SITE.courses.length-1);
  $("#courseTabs").innerHTML=SITE.courses.map((c,i)=>`<button class="tab" role="tab" aria-selected="${i===ci}" aria-controls="coursePanel" data-tab="${i}">${esc(L(c.title))}</button>`).join("");
  const c=SITE.courses[ci];if(!c){$("#coursePanel").innerHTML="";return;}
  const hasG=c.groups&&c.groups.length;const gi=hasG?Math.min(groupIdx,c.groups.length-1):0;
  const g=hasG?c.groups[gi]:null;
  const slotCard=sl=>{const x=slotPlan(c,sl);return `<div class="slot"><div class="slot-h">${L(x.label)?`<b>${esc(L(x.label))}</b>`:""}<span>${esc(price(x.amount,x.per))}</span></div>${byTime(sl.sessions).map(o=>`<div class="srow"><span class="dn">${esc(o.days.map(d=>DAYS[LANG][d]).join(t("and")))}</span><div class="pills"><span class="pill">${esc(range(o.start,o.end))}</span></div></div>`).join("")}</div>`;};
  const chooser=t(c.chooser==="group"?"chooseGroup":"chooseYear");
  const sched=list=>[1,2,3,4,5,6,0].map(d=>{const ss=list.filter(s=>s.day===d).sort((a,b)=>a.start.localeCompare(b.start));
    return ss.length?`<div class="srow${d===td?" today":""}"><span class="dn">${esc(DAYS[LANG][d])}${d===td?`<small>${esc(t("today"))}</small>`:""}</span><div class="pills">${ss.map(s=>`<span class="pill">${esc(range(s.start,s.end))}</span>`).join("")}</div></div>`:"";}).join("");
  $("#coursePanel").innerHTML=`<div class="cpanel" role="tabpanel"><div class="cinfo"><h3>${esc(L(c.title))}</h3>
    ${L(c.audience)?`<div class="who">${esc(L(c.audience))}</div>`:""}
    <p>${esc(L(c.description))}</p>
    <div class="prices">${plans(c).map(x=>`<div class="pr">${L(x.label)?`<span>${esc(L(x.label))}</span>`:""}<b>${esc(price(x.amount,x.per))}</b></div>`).join("")}</div>
    ${L(c.priceNote)?`<p class="pnote">${esc(L(c.priceNote))}</p>`:""}
    <div class="row"><button class="btn" data-course="${ci}">${esc(t("register"))}</button></div></div>
    <div class="sched">${hasG?`<h4 class="sh">${esc(chooser)}</h4><div class="ychips" role="group" aria-label="${esc(chooser)}">${c.groups.map((x,i)=>`<button class="ychip" aria-pressed="${i===gi}" data-group="${i}">${esc(L(x.name))}</button>`).join("")}</div>${g.slots?`<h4 class="sh">${esc(t("groupsOf"))} · ${esc(L(g.name))}</h4><div class="slots">${g.slots.map(slotCard).join("")}</div>`:`<h4 class="sh">${esc(t("schedule"))} · ${esc(L(g.name))}</h4>${L(g.note)?`<p class="gnote">${esc(L(g.note))}</p>`:""}${sched(g.sessions)}`}`:`<h4 class="sh">${esc(t("schedule"))}</h4>${sched(c.sessions)}`}</div></div>`;
}

/* ====== Registration ====== */
let current=null;
const regTitle=()=>L(current.item.title)+(current.group?" · "+L(current.group.name):"");
const regTitleWa=()=>regTitle()+(curSlot()?" ("+slotText(curSlot(),true)+")":"");
function whenText(){
  const it=current.item;
  if(current.type==="course"){
    const g=current.group,sl=curSlot();
    const s=sl?slotText(sl,true):[...new Set(((g?g.sessions:it.sessions)||[]).map(x=>DSHORT[LANG][x.day]+" "+range(x.start,x.end)))].join(", ");
    return [L(it.audience),g&&L(g.note),s].filter(Boolean).join(" · ");
  }
  if(current.type==="vacancy")return t("hiring");
  if(current.type==="club"&&!it.date)return [t("freq")[it.freq],t("datesTba")].join(" · ");
  return [fmt(it.date)+(it.start?", "+range(it.start,it.end):""),L(it.venue),it.price!=null?price(it.price):""].filter(Boolean).join(" · ");
}
function openReg(item,type){
  if(item.page){location.href=item.page;return;}
  current={item,type,group:type==="course"&&item.groups&&item.groups.length?item.groups[Math.min(groupIdx,item.groups.length-1)]:null};
  const f=$("#regForm");f.reset();f.hidden=false;$("#done").hidden=true;
  $("#mTitle").textContent=regTitle();{const mp=$("#mPoster");if(item.poster&&type!=="event"){mp.src=item.poster;mp.alt=L(item.title);mp.hidden=false;}else{mp.hidden=true;mp.removeAttribute("src");}}$("#mWhen").textContent=whenText();
  $("#mDesc").textContent=L(item.description)||"";$("#mDesc").hidden=!L(item.description)||type==="course"||type==="vacancy";
  $("#peopleField").hidden=type==="course"||type==="vacancy";$("#attendeeField").hidden=type!=="course";$("#teamField").hidden=!item.team;
  $("#planOpts").innerHTML="";fillPlans();
  $("#noteLabel").textContent=t(type==="vacancy"?"fAbout":"fNote");
  f.elements.note.placeholder=t(type==="vacancy"?"fAboutPh":"fNotePh");
  $("#peopleLabel").textContent=t(item.team?"fPlayers":"fPeople");
  $("#mErr").textContent="";setBusy(false);
  $("#modal").classList.add("open");document.body.style.overflow="hidden";
  setTimeout(()=>f.elements.name.focus(),60);
}
const curSlot=()=>{const g=current&&current.group;if(!g||!g.slots)return null;const r=$("#regForm").querySelector("input[name=slot]:checked");return g.slots[r?Number(r.value):0]||g.slots[0];};
function fillPlans(){
  const it=current.item,g=current.group,checked=($("#regForm").querySelector("input[name=slot]:checked,input[name=plan]:checked")||{}).value||"0";
  if(current.type==="course"&&g&&g.slots){
    $("#planLegend").textContent=t("fSlot");$("#planField").hidden=false;
    $("#planOpts").innerHTML=g.slots.map((sl,i)=>`<label class="opt"><input type="radio" name="slot" value="${i}"${String(i)===checked?" checked":""}><span>${esc(slotText(sl,true))}<small>${esc(planText(slotPlan(it,sl)))}</small></span></label>`).join("");
    return;
  }
  const ps=current.type==="course"?plans(it):[];
  $("#planLegend").textContent=t("fPlan");$("#planField").hidden=ps.length<2;
  $("#planOpts").innerHTML=ps.length<2?"":ps.map((x,i)=>`<label class="opt"><input type="radio" name="plan" value="${i}"${String(i)===checked?" checked":""}><span>${esc(planText(x))}</span></label>`).join("");
}
$("#planOpts").addEventListener("change",()=>{if(current)$("#mWhen").textContent=whenText();});
function closeReg(){$("#modal").classList.remove("open");document.body.style.overflow="";}
const online=()=>/^https:\/\//.test(SITE.registrationUrl||"");
function setBusy(b){const btn=$("#submitBtn");btn.disabled=b;btn.textContent=b?t("fSending"):t(online()?"fSubmit":"fWa");$("#fHelp").textContent=t(online()?"fHelp":"fHelpWa");}
function payload(){
  const f=$("#regForm").elements,it=current.item;
  return {type:current.type,item:it.title.en||L(it.title),
    group:current.group?gname(current.group)+(curSlot()?" · "+inLang("en",()=>slotText(curSlot(),true)):""):"",date:it.date||"",time:it.start?range(it.start,it.end):"",
    name:f.name.value.trim(),phone:f.phone.value.trim(),email:f.email.value.trim(),
    people:current.type==="course"||current.type==="vacancy"?"":f.people.value,team:it.team?f.team.value.trim():"",
    attendee:current.type==="course"?f.attendee.value.trim():"",plan:planChoice(),note:f.note.value.trim(),lang:LANG,website:f.website.value};
}
function planChoice(){
  if(current.type!=="course")return "";const ps=plans(current.item),sl=curSlot();
  const r=$("#regForm").querySelector("input[name=plan]:checked");const x=sl?slotPlan(current.item,sl):ps[r?Number(r.value):0];
  return x&&x.amount!=null?planText(x):"";
}
function waMessage(){
  const p=payload(),lines=[current.type==="vacancy"?t("waJob")(regTitle()):t("waHello")(regTitleWa(),p.date?fmt(p.date):"")];
  lines.push(`${t("waName")}: ${p.name}`,`${t("waPhone")}: ${p.phone}`);
  if(p.email)lines.push(`${t("waEmail")}: ${p.email}`);
  if(p.team)lines.push(`${t("waTeam")}: ${p.team}`);
  if(p.people&&Number(p.people)>1)lines.push(`${t("waPeople")}: ${p.people}`);
  if(p.plan)lines.push(`${t("fPlan")}: ${p.plan}`);
  if(p.attendee)lines.push(`${t("waAttending")}: ${p.attendee}`);
  if(p.note)lines.push(`${t("waNote")}: ${p.note}`);
  return lines.join("\n");
}
const waLink=()=>`https://wa.me/${wa()}?text=${encodeURIComponent(waMessage())}`;
$("#regForm").addEventListener("input",()=>{$("#mErr").textContent="";});
$("#regForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const f=$("#regForm").elements;
  if(!f.name.value.trim()||f.phone.value.replace(/\D/g,"").length<7){$("#mErr").textContent=t("fErr");return;}
  if(!online()){window.open(waLink(),"_blank","noopener");return;}
  setBusy(true);
  try{
    if(!(await saveToSheet(payload())))throw new Error("not saved");
    $("#okText").textContent=t(current.type==="vacancy"?"okTextJob":"okText")(regTitle());
    $("#okWa").href=waLink();$("#okWa").hidden=!wa();
    $("#regForm").hidden=true;$("#done").hidden=false;
  }catch(err){
    $("#mErr").innerHTML=`${esc(t("fNetErr"))} <a href="${esc(waLink())}" target="_blank" rel="noopener">WhatsApp</a>`;
  }finally{setBusy(false);}
});

/* Send to the Google Sheet and wait for Google's "saved" reply (tries 3 times).
   Returns true only when the row is really saved, so nobody sees "done" for a lost registration. */
async function saveToSheet(data){
  const body = new URLSearchParams(data);
  for (let i = 0; i < 3; i++) {
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(SITE.registrationUrl, {method: "POST", body, signal: ctl.signal});
      clearTimeout(timer);
      const j = await r.json();
      if (j && j.ok) return true;
      if (j && j.error === "missing") return false;
    } catch (e) { /* network problem or Google error: try again */ }
    await new Promise(res => setTimeout(res, 2000 * (i + 1)));
  }
  return false;
}

/* ====== Questions & feedback ====== */
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
const fbKind=()=>($("#fbForm").querySelector("input[name=kind]:checked")||{}).value||"Question";
const fbRating=()=>($("#fbForm").querySelector("input[name=rating]:checked")||{}).value||"";
function renderFb(){
  const k=fbKind();
  $("#fbStarOpts").innerHTML=[1,2,3,4,5].map(n=>`<label class="star${Number(fbRating())>=n?" on":""}" title="${esc(t("fbStar")(n))}"><input type="radio" name="rating" value="${n}"${String(n)===fbRating()?" checked":""} aria-label="${esc(t("fbStar")(n))}">${STAR}</label>`).join("");
  $("#fbStars").hidden=k!=="Review";
  $("#fbMsgLabel").textContent=t("fbMsg"+k);
  $("#fbContactLabel").textContent=t(k==="Question"?"fbContact":"fbContactOpt");
  $("#fbHelp").textContent=t(k==="Question"?"fbHelpQuestion":"fbHelp");
}
$("#fbForm").addEventListener("change",e=>{
  if(e.target.name==="rating")$("#fbStarOpts").querySelectorAll(".star").forEach((el,i)=>el.classList.toggle("on",i<Number(fbRating())));
  if(e.target.name==="kind")renderFb();
});
$("#fbForm").addEventListener("input",()=>{$("#fbErr").textContent="";});
$("#fbForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const f=e.target.elements,k=fbKind(),msg=f.message.value.trim(),contact=f.contact.value.trim();
  const isEmail=/@/.test(contact),okContact=isEmail?/^\S+@\S+\.\S+$/.test(contact):contact.replace(/\D/g,"").length>=7;
  if(!msg){$("#fbErr").textContent=t("fbErrMsg");f.message.focus();return;}
  if((k==="Question"&&!contact)||(contact&&!okContact)){$("#fbErr").textContent=t("fbErrContact");f.contact.focus();return;}
  if(!online()){
    window.open(`https://wa.me/${wa()}?text=${encodeURIComponent([t("waFb")(t("fb"+k)),msg,f.name.value.trim()].filter(Boolean).join("\n"))}`,"_blank","noopener");return;
  }
  const btn=$("#fbBtn");btn.disabled=true;btn.textContent=t("fSending");
  try{
    if(!(await saveToSheet({
      type:"feedback",item:k,rating:k==="Review"?fbRating():"",note:msg,name:f.name.value.trim(),
      phone:isEmail?"":contact,email:isEmail?contact:"",lang:LANG,website:f.website.value})))throw new Error("not saved");
    $("#fbOkText").textContent=t(k==="Question"?"fbOkQuestion":"fbOk");
    $("#fbForm").hidden=true;$("#fbDone").hidden=false;
  }catch(err){$("#fbErr").textContent=t("fbNetErr");}
  finally{btn.disabled=false;btn.textContent=t("fbSend");}
});
$("#fbAgain").addEventListener("click",()=>{const f=$("#fbForm");f.reset();f.hidden=false;$("#fbDone").hidden=true;renderFb();f.elements.message.focus();});

/* ====== Events ====== */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-job],[data-ev],[data-up],[data-club],[data-course],[data-close],[data-tab],[data-lang],[data-group],[data-more],[data-cat]");
  if(!b){if(e.target.id==="modal")closeReg();return;}
  if(b.dataset.lang){LANG=b.dataset.lang;try{localStorage.setItem("qh-lang",LANG);}catch(err){}
    render();if(current&&$("#modal").classList.contains("open")){$("#mTitle").textContent=regTitle();if(!$("#regForm").hidden)fillPlans();$("#mWhen").textContent=whenText();setBusy(false);}renderFb();return;}
  if(b.hasAttribute("data-close"))return closeReg();
  if(b.dataset.cat){CAT=b.dataset.cat;SHOWALL=false;renderEvents();return;}
  if(b.hasAttribute("data-more")){SHOWALL=!SHOWALL;renderEvents();if(!SHOWALL)$("#events").scrollIntoView();return;}
  if(b.dataset.tab!=null){courseIdx=Number(b.dataset.tab);groupIdx=0;return renderCourses();}
  if(b.dataset.group!=null){groupIdx=Number(b.dataset.group);return renderCourses();}
  if(b.dataset.job!=null)return openReg(SITE.vacancies[Number(b.dataset.job)],"vacancy");
  if(b.dataset.up!=null)return openReg(UP[Number(b.dataset.up)],"event");
  if(b.dataset.ev!=null){const it=EVENTS[Number(b.dataset.ev)];return openReg(it,it.club?"club":"event");}
  if(b.dataset.club!=null){const c=SITE.clubs[Number(b.dataset.club)];const now=new Date(),d=clubDates(c,3).find(x=>!c.start||new Date(x+"T"+c.start)>now);return openReg(d?withTopic(c,d):Object.assign({},c,{date:""}),"club");}
  if(b.dataset.course!=null)return openReg(SITE.courses[Number(b.dataset.course)],"course");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeReg();});
LANG=pickLang();
// Phone menu button
(()=>{const top=document.querySelector("header.top"),btn=$("#menuBtn");
  const set=o=>{top.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);};
  btn.addEventListener("click",()=>set(!top.classList.contains("open")));
  $("#mainNav").addEventListener("click",e=>{if(e.target.closest("a"))set(false);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false);});
})();
render();
