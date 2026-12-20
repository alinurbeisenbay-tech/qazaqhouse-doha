/* =====================================================================
   QAZAQ HOUSE DOHA — SITE CONTENT
   This is the only file you need to edit to update the website.
   Text fields take three languages: {en:"…", kk:"…", ru:"…"}
   Dates are "YYYY-MM-DD", times are 24-hour "HH:MM".
   ===================================================================== */

const SITE = {
  /* Paste your Google Apps Script web-app URL here (see README.md).
     While it is empty, registrations are sent through WhatsApp instead. */
  registrationUrl: "https://script.google.com/macros/s/AKfycbyXkOkPgQw1IvkpyaOLyII2stMWWjJvshv2QHBljhfkqQShLSSZdLC6441JGgOjrZRHyg/exec",

  whatsapp: "+97451318882",
  instagram: "qazaqhouse.doha",
  email: "",
  address: "",        // e.g. "Building 12, Street 340, Al Sadd, Doha"
  mapsUrl: "",        // Google Maps share link
  hours: "",

  tagline: {
    en: "<b>Qazaq House</b> is a center that not only introduces Kazakh culture and traditions, but also opens the door to business connections and creative collaboration.",
    kk: "<b>Qazaq House</b> — қазақ мәдениеті мен дәстүрін таныстырып қана қоймай, іскерлік байланыстар мен шығармашылық ынтымақтастыққа мүмкіндік беретін орталық.",
    ru: "<b>Qazaq House</b> — центр, который не только знакомит с казахской культурой и традициями, но и открывает возможности для деловых связей и творческого сотрудничества."
  },

  about: [
    [{en:"Mission",kk:"Миссия",ru:"Миссия"},
     {en:"To preserve and promote Kazakh culture, language and traditions in Qatar.",kk:"Қатар елінде қазақ мәдениетін, тілін және дәстүрін сақтау және дәріптеу.",ru:"Сохранять и популяризировать казахскую культуру, язык и традиции в Катаре."}],
    [{en:"Goals",kk:"Мақсат",ru:"Цели"},
     {en:"To grow the everyday use of the Kazakh language, bring Kazakhs in Qatar together, and showcase our rich culture and traditions.",
      kk:"Қазақ тілінің қолданысын арттыру, Қатардағы қазақтардың басын қосып, жақындастыру және бай мәдениетіміз бен дәстүрімізді паш ету.",
      ru:"Расширять использование казахского языка, объединять и сближать казахов Катара и показывать богатство нашей культуры и традиций."}],
    [{en:"Who we’re for",kk:"Біздің аудитория",ru:"Для кого мы"},
     {en:"Kazakhstanis living in Qatar: families, students and young professionals, and Kazakh children.",
      kk:"Қатар елінде өмір сүріп жатқан қазақстандық азамат пен азаматшалар, отбасылы кісілер, білім алып жатқан жас мамандар және қазақ балалары.",
      ru:"Казахстанцы, живущие в Катаре: семьи, студенты и молодые специалисты, а также казахские дети."}]
  ],

  directions: [
    {icon:"culture",title:{en:"Cultural development",kk:"Мәдени даму",ru:"Культурное развитие"},
     text:{en:"Language courses, dombyra, master classes, a library and kids’ camps.",kk:"Тіл курстары, домбыра, шеберлік сабақтары, кітапхана, балалар лагерлері.",ru:"Языковые курсы, домбра, мастер-классы, библиотека и детские лагеря."}},
    {icon:"community",title:{en:"Community life",kk:"Қоғамдық өмір",ru:"Общественная жизнь"},
     text:{en:"Festivals, national holidays like Nauryz, Republic Day and Independence Day, and open events.",kk:"Фестивальдар, Наурыз, Республика күні, Тәуелсіздік күні сияқты мерекелер, ашық іс-шаралар.",ru:"Фестивали, национальные праздники — Наурыз, День Республики, День Независимости — и открытые мероприятия."}},
    {icon:"personal",title:{en:"Personal growth",kk:"Тұлғалық даму",ru:"Личностное развитие"},
     text:{en:"Interest clubs, seminars, digital literacy and mentorship.",kk:"Қызығушылықтар бойынша клубтар, семинарлар, цифрлық сауаттылық, тәлімгерлік.",ru:"Клубы по интересам, семинары, цифровая грамотность и наставничество."}},
    {icon:"professional",title:{en:"Professional development",kk:"Кәсіби даму",ru:"Профессиональное развитие"},
     text:{en:"Business breakfasts, professional seminars and workshops.",kk:"Бизнес таңғы астар, кәсіби семинарлар және воркшоптар.",ru:"Бизнес-завтраки, профессиональные семинары и воркшопы."}}
  ],

  partners: [],

  /* ---------------------------------------------------------------
     EVENTS (one-time). The next 3 upcoming ones are shown as big
     cards at the top of the site. Optional fields:
       start, end   "18:00"
       venue        {en,kk,ru}
       price        number in QAR, 0 = free, null = not shown
       poster       "assets/img/posters/file.jpg" (portrait 4:5 works best)
       team: true   asks for a team name (tournaments)
       cat          sport | culture | games | learn | family
     --------------------------------------------------------------- */
  events: [
    {cat:"culture", date:"2026-12-11", start:"18:00", price:null,
     poster:"assets/img/posters/movie-night-qara-altyn.jpg",
     title:{en:"Movie night: Qara Altyn", kk:"Кино кеші: «Қара алтын»", ru:"Киновечер: «Кара алтын»"},
     venue:{en:"Qazaq House", kk:"Qazaq House", ru:"Qazaq House"},
     description:{en:"We’re watching Qara Altyn (Black Gold), a film by Murat Eszhan. Popcorn and drinks are on us.",
       kk:"Мұрат Есжанның «Қара алтын» фильмін бірге көреміз. Попкорн мен сусындар беріледі.",
       ru:"Смотрим фильм Мурата Есжана «Кара алтын». Попкорн и напитки — от нас."}},

    {cat:"games", date:"2026-12-12", start:"17:00", price:null, team:true,
     poster:"assets/img/posters/cs2-tournament.webp",
     title:{en:"CS2 tournament", kk:"CS2 турнирі", ru:"Турнир по CS2"},
     venue:{en:"Virtuocity, Doha Festival City", kk:"Virtuocity, Doha Festival City", ru:"Virtuocity, Doha Festival City"},
     description:{en:"Get your team together and play Counter-Strike 2 at Virtuocity. Register your team, or sign up alone and we’ll find you one.",
       kk:"Командаңызды жинап, Virtuocity-де Counter-Strike 2 ойнаңыз. Команданы тіркеңіз немесе жалғыз жазылыңыз, біз команда тауып береміз.",
       ru:"Соберите команду и сыграйте в Counter-Strike 2 в Virtuocity. Зарегистрируйте команду или запишитесь один — мы найдём вам команду."}},

    /* Qazaq Fest has its own registration page: fest/ (families, children, fair sellers).
       prices: {adult, child} in QAR; freeUnder: children younger than this age are free.
       page: the card's Register button opens this link.
       payment: shown after someone registers, with the exact amount to pay.
       closed: true = registration closed: the page shows the event but no form (remove it to reopen).
       waitlist: true = fully booked. The page takes names for a waiting list and hides the payment
       steps (the payment details below stay saved). Set it back to false to reopen normal registration. */
    {id:"qazaq-fest", page:"fest/", waitlist:true, closed:true, cat:"culture", date:"2026-12-19", start:"10:00", price:null,
     prices:{adult:50, child:20, freeUnder:5},
     payment:{method:"Fawran", crAlias:"219730", remittanceType:"Goods & Services", purpose:"Online Orders/ Purchases"},
     poster:"assets/img/posters/qazaq-fest.webp",
     mapsUrl:"https://www.google.com/maps/search/?api=1&query=Crescent+Park+Lusail+Qatar",
     title:{en:"Qazaq Fest: Independence Day picnic", kk:"Qazaq Fest: Тәуелсіздік күніне арналған пикник", ru:"Qazaq Fest: пикник ко Дню Независимости"},
     venue:{en:"Crescent Park – South", kk:"Crescent Park – South", ru:"Crescent Park – South"},
     description:{en:"A family picnic for Kazakhstan’s Independence Day. Games for adults and kids, an art session, a fair and plov.",
       kk:"Қазақстанның Тәуелсіздік күніне арналған отбасылық пикник. Ересектер мен балаларға арналған ойындар, арт-сессия, жәрмеңке және палау.",
       ru:"Семейный пикник ко Дню Независимости Казахстана. Игры для взрослых и детей, арт-сессия, ярмарка и плов."},
     program:[
       {en:"Games for adults and kids", kk:"Ересектер мен балаларға арналған ойындар", ru:"Игры для взрослых и детей"},
       {en:"Art session", kk:"Арт-сессия", ru:"Арт-сессия"},
       {en:"Fair", kk:"Жәрмеңке", ru:"Ярмарка"},
       {en:"Food: plov is on us", kk:"Тағамдар: палау біздің тараптан", ru:"Еда: плов от нас"}],
     fair:{en:"You can sell desserts, snacks, Kazakh jewellery and other national items at the fair. Just bring them: someone from our team will sell them for you. No main dishes, please: we already have plov.",
       kk:"Жәрмеңкеде тәттілер, тіскебасарлар, қазақтың әшекейлері және басқа да ұлттық бұйымдарды сатуға болады. Сізге тек әкеліп беру керек: оларды сіз үшін біздің команданың адамы сатады. Негізгі тағам әкелудің қажеті жоқ: палау дайын болады.",
       ru:"На ярмарке можно продавать десерты, закуски, казахские украшения и другие национальные атрибуты. Вам нужно только привезти их: продавать за вас будет человек из нашей команды. Основные блюда не нужны: плов уже будет."}},

    /* Kazakh Songs Night has its own registration page: livemusic/ (qazaqhouse.com/livemusic). */
    {id:"songs-night", page:"livemusic/", cat:"culture", date:"2027-01-14", start:"17:00", price:150,
     poster:"assets/img/posters/songs-night.jpg",
     subtitle:{en:"Beloved songs in Kazakh & Russian: timeless classics and modern hits", kk:"Қазақ және орыс тілдеріндегі сүйікті әндер: мәңгілік классика мен бүгінгі хиттер", ru:"Любимые песни на казахском и русском: вечная классика и современные хиты"},
     highlights:{en:["Live music: songs, poetry and nostalgia","A special guest from Kazakhstan","Coffee break included","Plenty of snacks for everyone"],
       kk:["Жанды музыка: әндер, поэзия, сағыныш","Қазақстаннан арнайы қонақ","Кофе-брейк бағасына кіреді","Бәріне жететін тіскебасарлар"],
       ru:["Живая музыка: песни, поэзия, ностальгия","Специальный гость из Казахстана","Кофе-брейк включён","Угощений хватит всем"]},
     title:{en:"Kazakh Songs Night: an evening of live music", kk:"Қазақ әндері кеші: жанды музыка", ru:"Вечер казахских песен: живая музыка"},
     mapsUrl:"https://www.google.com/maps/search/?api=1&query=35+Luxury+Towers+West+Bay+Doha",
     venue:{en:"35 Luxury Towers, West Bay, Doha", kk:"35 Luxury Towers, West Bay, Доха", ru:"35 Luxury Towers, West Bay, Доха"},
     description:{en:"Beloved songs in Kazakh and Russian, from timeless classics to modern hits, with poetry and nostalgia. A special guest from Kazakhstan. Coffee break included, with plenty of snacks for everyone.",
       kk:"Қазақ және орыс тілдеріндегі сүйікті әндер: мәңгілік классикадан бүгінгі хиттерге дейін, поэзия мен сағыныш. Қазақстаннан арнайы қонақ. Кофе-брейк бар, бәріне жететін тіскебасарлар.",
       ru:"Любимые песни на казахском и русском: от вечной классики до современных хитов, поэзия и ностальгия. Специальный гость из Казахстана. Кофе-брейк включён, угощений хватит всем."}}
  ],

  /* ---------------------------------------------------------------
     CLUBS that repeat. Each club gets its dates from either
       rule:  {nth:[1], weekday:0}  → 1st Sunday of every month
              (weekday: Sunday=0, Monday=1 … Saturday=6;
               nth:[2,4] means 2nd and 4th)
       dates: ["2026-12-10","2026-12-24"]  → exact dates
       every: {weeks:2, from:"2026-12-14"}  → every 2 weeks from that date
     Leave all empty and the site says dates are announced on Instagram.
     topics: {"2027-01-10":{kk,ru,en}}  → optional topic for one date
       (e.g. the book), shown next to that date everywhere on the site.
     posters: {"2027-01-18":"assets/img/posters/file.jpg"}  → optional
       poster for one date, shown on the club card and in the sign-up window.
     freq (the label on the card): weekly | biweekly | twice | monthly
     --------------------------------------------------------------- */
  clubs: [
    {id:"shanyraq", freq:"monthly", rule:{nth:[1], weekday:0}, start:"09:00", end:"", price:null, color:"#12449A",
     title:{en:"Shanyraq Speaking Club", kk:"«Шаңырақ» сөйлесу клубы", ru:"Разговорный клуб «Шанырак»"},
     description:{en:"Our monthly Kazakh speaking club. Practice the language and meet the community. All levels welcome.",
       kk:"Ай сайынғы қазақ тілінде сөйлесу клубы. Тілді жаттықтырып, қауымдастықпен танысыңыз. Кез келген деңгейге ашық.",
       ru:"Ежемесячный разговорный клуб на казахском языке. Практикуйте язык и знакомьтесь с общиной. Подходит для любого уровня."}},

    {id:"reading", freq:"monthly", dates:["2027-01-10","2027-02-04","2027-03-21","2027-04-18","2027-05-16","2027-06-13","2027-06-20"],
     topics:{"2027-01-10":{kk:"«Бақытсыз Жамал» — Міржақып Дулатұлы",ru:"«Несчастная Жамал» — Миржакып Дулатов",en:"“Unhappy Zhamal” by Mirzhakyp Dulatuly"},
       "2027-02-04":{kk:"«1984» — Джордж Оруэлл",ru:"«1984» — Джордж Оруэлл",en:"“1984” by George Orwell"},
       "2027-03-21":{kk:"«Отбасы бақыты» — Лев Толстой",ru:"«Семейное счастие» — Лев Толстой",en:"“Family Happiness” by Leo Tolstoy"},
       "2027-04-18":{kk:"«Ең бақытты күн» — Әбіш Кекілбайұлы",ru:"«Самый счастливый день» — Абиш Кекильбаев",en:"“The Happiest Day” by Abish Kekilbayuly"},
       "2027-05-16":{kk:"«Біздің заманның қаһарманы» — Михаил Лермонтов",ru:"«Герой нашего времени» — Михаил Лермонтов",en:"“A Hero of Our Time” by Mikhail Lermontov"},
       "2027-06-13":{kk:"«Ақ боз үй» — Смағұл Елубай",ru:"«Ак боз уй» — Смагул Елубай",en:"“Ak Boz Uy” (The White Yurt) by Smagul Yelubay"},
       "2027-06-20":{kk:"Қорытынды: оқылған кітаптар бойынша сайыс",ru:"Итоги сезона: конкурс по прочитанным книгам",en:"Season finale: a contest on the books we read"}},
     posters:{"2027-01-10":"assets/img/posters/book-bakytsyz-zhamal.jpg",
       "2027-02-04":"assets/img/posters/book-1984.jpg",
       "2027-03-21":"assets/img/posters/book-otbasy-bakyty.jpg",
       "2027-04-18":"assets/img/posters/book-en-bakytty-kun.jpg",
       "2027-05-16":"assets/img/posters/book-bizdin-zamannyn-qaharmany.jpg",
       "2027-06-13":"assets/img/posters/book-ak-boz-ui.jpg"},
     start:"09:00", end:"", price:null, color:"#DB2777",
     title:{en:"Women’s Reading Club", kk:"Әйелдер кітап клубы", ru:"Женский книжный клуб"},
     description:{en:"A monthly reading circle for women. We pick one book and talk it over tea.",
       kk:"Әйелдерге арналған ай сайынғы кітап үйірмесі. Бір кітапты шай үстінде талқылаймыз.",
       ru:"Ежемесячный книжный круг для женщин. Выбираем одну книгу и обсуждаем её за чаем."}},

    {id:"quiz-latte", freq:"monthly", dates:["2027-01-18","2027-02-15","2027-03-15","2027-04-12","2027-05-10","2027-06-14","2027-09-13","2027-10-11","2027-11-15","2027-12-13"],
     topics:{"2027-01-18":{kk:"Vol. 3",ru:"Vol. 3",en:"Vol. 3"},
       "2027-02-15":{kk:"Vol. 4",ru:"Vol. 4",en:"Vol. 4"},
       "2027-03-15":{kk:"Vol. 5",ru:"Vol. 5",en:"Vol. 5"},
       "2027-04-12":{kk:"Vol. 6",ru:"Vol. 6",en:"Vol. 6"},
       "2027-05-10":{kk:"Vol. 7",ru:"Vol. 7",en:"Vol. 7"},
       "2027-06-14":{kk:"Vol. 8",ru:"Vol. 8",en:"Vol. 8"},
       "2027-09-13":{kk:"Vol. 9",ru:"Vol. 9",en:"Vol. 9"},
       "2027-10-11":{kk:"Vol. 10",ru:"Vol. 10",en:"Vol. 10"},
       "2027-11-15":{kk:"Vol. 11",ru:"Vol. 11",en:"Vol. 11"},
       "2027-12-13":{kk:"Vol. 12",ru:"Vol. 12",en:"Vol. 12"}},
     posters:{"2027-01-18":"assets/img/posters/quiz-latte-vol3.jpg",
       "2027-02-15":"assets/img/posters/quiz-latte-vol4.jpg",
       "2027-03-15":"assets/img/posters/quiz-latte-vol5.jpg",
       "2027-04-12":"assets/img/posters/quiz-latte-vol6.jpg",
       "2027-05-10":"assets/img/posters/quiz-latte-vol7.jpg",
       "2027-06-14":"assets/img/posters/quiz-latte-vol8.jpg",
       "2027-09-13":"assets/img/posters/quiz-latte-vol9.jpg",
       "2027-10-11":"assets/img/posters/quiz-latte-vol10.jpg",
       "2027-11-15":"assets/img/posters/quiz-latte-vol11.jpg",
       "2027-12-13":"assets/img/posters/quiz-latte-vol12.jpg"},
     start:"09:00", end:"", price:50, color:"#B45309",
     title:{en:"Quiz Latte", kk:"Quiz Latte", ru:"Quiz Latte"},
     description:{en:"A general-knowledge and logic quiz over coffee. Every answer is a piece of the puzzle. Questions are given in both Kazakh and Russian. Come with friends or join a team on the spot.",
       kk:"Кофе үстіндегі танымдық-логикалық квиз. Әр жауап – пазлдың бір бөлшегі. Сұрақтар қазақша және орысша қатар беріледі. Достарыңызбен келіңіз немесе орнында командаға қосылыңыз.",
       ru:"Познавательно-логический квиз за чашкой кофе. Каждый ответ – часть пазла. Вопросы звучат на казахском и русском параллельно. Приходите с друзьями или присоединяйтесь к команде на месте."}}
  ],

  /* ---------------------------------------------------------------
     CLASSES. sessions: day (Sunday=0 … Saturday=6), start, end.
     groups: [{name, note, sessions}] when a class has several groups
       (the site shows a button per group).
     A group can also hold several time options:
       {name, slots:[{sessions, plan}]}  plan = which price applies
       (0 = first price in prices, 1 = second…). Parents pick one
       time option when they register.
     chooser: "year" or "group" (label above the group buttons).
     prices: [{amount, per, label}]  per: month | term | lesson | course
     priceNote: discounts and other conditions, shown under the price.
     --------------------------------------------------------------- */
  courses: [
    {id:"arabic", prices:[{amount:500, per:"month"}],
     title:{en:"Arabic", kk:"Араб тілі", ru:"Арабский язык"},
     audience:null,
     description:{en:"Arabic lessons every Sunday evening: reading, writing and everyday conversation in a friendly group.",
       kk:"Әр жексенбі кешке араб тілі сабақтары: оқу, жазу және күнделікті сөйлесу, достық ортада.",
       ru:"Уроки арабского каждое воскресенье вечером: чтение, письмо и разговорная речь в дружной группе."},
     sessions:[{day:0,start:"18:00",end:"20:00"}]},

    {id:"kazakh", chooser:"group",
     prices:[{amount:300, per:"month", label:{en:"Twice a week", kk:"Аптасына екі рет", ru:"Два раза в неделю"}}],
     title:{en:"Kazakh language", kk:"Қазақ тілі", ru:"Казахский язык"},
     audience:{en:"Children", kk:"Балалар", ru:"Дети"},
     description:{en:"Speaking, reading and writing in Kazakh, taught through games, songs and stories. Three groups, each meeting twice a week. Choose a group to see its times.",
       kk:"Ойын, ән және ертегі арқылы қазақша сөйлеуге, оқуға және жазуға үйретеміз. Үш топ, әрқайсысы аптасына екі рет. Уақытын көру үшін топты таңдаңыз.",
       ru:"Учим говорить, читать и писать по-казахски через игры, песни и сказки. Три группы, каждая занимается два раза в неделю. Выберите группу, чтобы увидеть время."},
     sessions:[],
     groups:[
       {name:{en:"Group 1", kk:"1-топ", ru:"Группа 1"},
        note:{en:"For children who can read", kk:"Оқи алатын балаларға", ru:"Для детей, которые умеют читать"},
        sessions:[{day:0,start:"17:00",end:"18:00"},{day:3,start:"16:00",end:"17:00"}]},
       {name:{en:"Group 2", kk:"2-топ", ru:"Группа 2"},
        note:{en:"For children who can read", kk:"Оқи алатын балаларға", ru:"Для детей, которые умеют читать"},
        sessions:[{day:5,start:"09:00",end:"10:00"},{day:6,start:"09:00",end:"10:00"}]},
       {name:{en:"Group 3", kk:"3-топ", ru:"Группа 3"},
        note:{en:"For younger children who can’t read yet", kk:"Әлі оқи алмайтын кішкентай балаларға", ru:"Для младших детей, которые ещё не умеют читать"},
        sessions:[{day:5,start:"10:00",end:"11:00"},{day:6,start:"10:00",end:"11:00"}]}
     ]},

    {id:"math",
     prices:[
       {amount:600, per:"month", label:{en:"Twice a week", kk:"Аптасына екі рет", ru:"Два раза в неделю"}},
       {amount:300, per:"month", label:{en:"Once a week", kk:"Аптасына бір рет", ru:"Один раз в неделю"}}
     ],
     priceNote:{en:"Two or more children from one family: 100 QAR off for the second child when both children come twice a week.",
       kk:"Бір отбасынан екі не одан көп бала: екеуі де аптасына екі рет келсе, екінші балаға 100 QAR жеңілдік.",
       ru:"Двое и более детей из одной семьи: скидка 100 QAR на второго ребёнка, если оба занимаются два раза в неделю."},
     title:{en:"Maths", kk:"Математика", ru:"Математика"},
     audience:{en:"School children, Year 2 to Year 9", kk:"Мектеп оқушылары, Year 2 – Year 9", ru:"Школьники, Year 2 – Year 9"},
     description:{en:"Maths lessons in small groups by school year. Choose your child’s year to see the groups and times.",
       kk:"Оқу жылы бойынша шағын топтарда математика сабақтары. Топтар мен уақытты көру үшін балаңыздың оқу жылын таңдаңыз.",
       ru:"Занятия математикой в мини-группах по годам обучения. Выберите год обучения ребёнка, чтобы увидеть группы и время."},
     sessions:[],
     chooser:"year",
     groups:[
       {name:"Year 2", slots:[
         {sessions:[{day:3,start:"16:00",end:"17:00"}], plan:1}]},
       {name:"Year 3", slots:[
         {sessions:[{day:1,start:"17:00",end:"18:00"},{day:3,start:"17:00",end:"18:00"}], plan:0},
         {sessions:[{day:4,start:"16:00",end:"17:00"},{day:6,start:"11:00",end:"12:00"}], plan:0},
         {sessions:[{day:4,start:"15:00",end:"16:00"}], plan:1}]},
       {name:"Year 4", slots:[
         {sessions:[{day:4,start:"17:00",end:"18:00"}], plan:1}]},
       {name:"Year 5", slots:[
         {sessions:[{day:1,start:"18:00",end:"19:00"},{day:3,start:"18:00",end:"19:00"}], plan:0},
         {sessions:[{day:5,start:"11:00",end:"12:00"}], plan:1}]},
       {name:"Year 6", slots:[
         {sessions:[{day:5,start:"13:00",end:"14:00"}], plan:1}]},
       {name:"Year 7", slots:[
         {sessions:[{day:5,start:"13:00",end:"14:00"}], plan:1}]},
       {name:"Year 8", slots:[
         {sessions:[{day:0,start:"18:00",end:"19:00"}], plan:1}]},
       {name:"Year 9", slots:[
         {sessions:[{day:5,start:"14:00",end:"15:00"},{day:6,start:"12:00",end:"13:00"}], plan:0}]}
     ]}
  ],

  /* ---------------------------------------------------------------
     VACANCIES. Shown in the "Join our team" section and in a strip at
     the top of the site. Delete an entry when the role is filled.
     --------------------------------------------------------------- */
  vacancies: [
    {id:"dombyra-teacher",
     title:{en:"Dombyra teacher", kk:"Домбыра мұғалімі", ru:"Преподаватель домбры"},
     description:{en:"We’re looking for a dombyra teacher to run group lessons for children and adults at Qazaq House in Doha. Part-time, with a schedule we agree together.",
       kk:"Дохадағы Qazaq House-та балалар мен ересектерге топтық сабақ беретін домбыра мұғалімін іздейміз. Толық емес жұмыс күні, кестені бірге келісеміз.",
       ru:"Ищем преподавателя домбры для групповых занятий с детьми и взрослыми в Qazaq House в Дохе. Частичная занятость, расписание согласуем вместе."},
     points:[
       {en:"You play the dombyra well and enjoy teaching", kk:"Домбыраны жақсы тартасыз және үйреткенді ұнатасыз", ru:"Хорошо играете на домбре и любите учить"},
       {en:"You live in Qatar or are moving here", kk:"Қатарда тұрасыз немесе көшіп келе жатырсыз", ru:"Живёте в Катаре или переезжаете сюда"},
       {en:"Teaching experience is a plus", kk:"Сабақ беру тәжірибесі артықшылық болады", ru:"Опыт преподавания будет плюсом"}
     ]}
  ],

  /* Photos: {src:"assets/img/photos/file.jpg", caption:{en,kk,ru}} */
  photos: []
};
