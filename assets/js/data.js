/* =====================================================================
   QAZAQ HOUSE DOHA — SITE CONTENT
   This is the only file you need to edit to update the website.
   Text fields take three languages: {en:"…", kk:"…", ru:"…"}
   Dates are "YYYY-MM-DD", times are 24-hour "HH:MM".
   ===================================================================== */

const SITE = {
  /* Paste your Google Apps Script web-app URL here (see README.md).
     While it is empty, registrations are sent through WhatsApp instead. */
  registrationUrl: "",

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

    {cat:"culture", date:"2026-12-19", price:null,
     title:{en:"Independence Day celebration", kk:"Тәуелсіздік күні мерекесі", ru:"Празднование Дня Независимости"},
     description:{en:"Let’s celebrate 35 years of Kazakhstan’s independence together. Time and place will be announced on Instagram. Register now to save your spot.",
       kk:"Қазақстан Тәуелсіздігінің 35 жылдығын бірге тойлайық. Уақыты мен орны Instagram-да жарияланады. Орныңызды қазір брондаңыз.",
       ru:"Отметим вместе 35 лет Независимости Казахстана. Время и место объявим в Instagram. Запишитесь сейчас, чтобы забронировать место."}},

    // ---- Year plan ----
    {cat:"sport", date:"2027-01-08", price:null, title:{en:"Football tournament", kk:"Футбол турнирі", ru:"Футбольный турнир"}, team:true},
    {cat:"sport", date:"2027-01-22", price:null, title:{en:"Volleyball tournament", kk:"Волейбол турнирі", ru:"Волейбольный турнир"}, team:true},
    {cat:"family", date:"2027-02-05", price:null, title:{en:"Winter picnic", kk:"Қысқы пикник", ru:"Зимний пикник"}},
    {cat:"culture", date:"2027-02-19", price:null, title:{en:"Iftar", kk:"Ауызашар", ru:"Ифтар (ауызашар)"}},
    {cat:"sport", date:"2027-03-05", price:null, title:{en:"Padel night (Ramadan)", kk:"Падел кеші (Рамазан)", ru:"Вечер падела (Рамадан)"}},
    {cat:"culture", date:"2027-03-19", price:null, title:{en:"Nauryz and Oraza Ait", kk:"Наурыз және Ораза айт", ru:"Наурыз и Ораза айт"}},
    {cat:"sport", date:"2027-04-02", price:null, title:{en:"Chess tournament", kk:"Шахмат турнирі", ru:"Шахматный турнир"}},
    {cat:"learn", date:"2027-04-16", price:null, title:{en:"Unect Talks #2", kk:"Unect Talks #2", ru:"Unect Talks #2"}},
    {cat:"sport", date:"2027-04-30", price:null, title:{en:"Table tennis tournament (2×2)", kk:"Үстел теннисі турнирі (2×2)", ru:"Турнир по настольному теннису (2×2)"}, team:true},
    {cat:"culture", date:"2027-05-14", price:null, title:{en:"Kazakh cinema night", kk:"Қазақ киносы кеші", ru:"Вечер казахского кино"}},
    {cat:"culture", date:"2027-05-28", price:null, title:{en:"Kurban Ait and beshbarmak night", kk:"Құрбан айт және бешбармақ кеші", ru:"Курбан айт и вечер бешбармака"}},
    {cat:"games", date:"2027-06-11", price:null, title:{en:"CS2 tournament", kk:"CS2 турнирі", ru:"Турнир по CS2"}, team:true},
    {cat:"games", date:"2027-06-25", price:null, title:{en:"Mafia night", kk:"Мафия кеші", ru:"Вечер мафии"}},
    {cat:"sport", date:"2027-07-09", price:null, title:{en:"Bowling night", kk:"Боулинг кеші", ru:"Вечер боулинга"}},
    {cat:"games", date:"2027-07-23", price:null, title:{en:"Billiards night", kk:"Бильярд кеші", ru:"Вечер бильярда"}},
    {cat:"games", date:"2027-08-06", price:null, title:{en:"FIFA tournament (PS5)", kk:"FIFA турнирі (PS5)", ru:"Турнир по FIFA (PS5)"}},
    {cat:"learn", date:"2027-08-20", price:null, title:{en:"Psychology master class", kk:"Психология шеберлік сабағы", ru:"Мастер-класс по психологии"}},
    {cat:"culture", date:"2027-09-03", price:null, title:{en:"Welcome party for new students", kk:"Жаңа студенттерді қарсы алу кеші", ru:"Вечер знакомства для новых студентов"}},
    {cat:"learn", date:"2027-09-17", price:null, title:{en:"Unect Talks #3", kk:"Unect Talks #3", ru:"Unect Talks #3"}}
  ],

  /* ---------------------------------------------------------------
     CLUBS that repeat. Each club gets its dates from either
       rule:  {nth:[1], weekday:0}  → 1st Sunday of every month
              (weekday: Sunday=0, Monday=1 … Saturday=6;
               nth:[2,4] means 2nd and 4th)
       dates: ["2026-12-10","2026-12-24"]  → exact dates
     Leave both empty and the site says dates are announced on Instagram.
     --------------------------------------------------------------- */
  clubs: [
    {id:"shanyraq", freq:"monthly", rule:{nth:[1], weekday:0}, start:"", end:"", price:null, color:"#12449A",
     title:{en:"Shanyraq Speaking Club", kk:"«Шаңырақ» сөйлесу клубы", ru:"Разговорный клуб «Шанырак»"},
     description:{en:"Our monthly Kazakh speaking club. Practice the language and meet the community. All levels welcome.",
       kk:"Ай сайынғы қазақ тілінде сөйлесу клубы. Тілді жаттықтырып, қауымдастықпен танысыңыз. Кез келген деңгейге ашық.",
       ru:"Ежемесячный разговорный клуб на казахском языке. Практикуйте язык и знакомьтесь с общиной. Подходит для любого уровня."}},

    {id:"reading", freq:"monthly", rule:{nth:[3], weekday:0}, start:"", end:"", price:null, color:"#DB2777",
     title:{en:"Women’s Reading Club", kk:"Әйелдер кітап клубы", ru:"Женский книжный клуб"},
     description:{en:"A monthly reading circle for women. We pick one book and talk it over tea.",
       kk:"Әйелдерге арналған ай сайынғы кітап үйірмесі. Бір кітапты шай үстінде талқылаймыз.",
       ru:"Ежемесячный книжный круг для женщин. Выбираем одну книгу и обсуждаем её за чаем."}},

    {id:"quiz-latte", freq:"twice", dates:[], start:"", end:"", price:null, color:"#B45309",
     title:{en:"Quiz Latte", kk:"Quiz Latte", ru:"Quiz Latte"},
     description:{en:"A team quiz over coffee, twice a month. Bring friends or join a team on the spot.",
       kk:"Ай сайын екі рет кофе үстінде командалық квиз. Достарыңызбен келіңіз немесе орнында командаға қосылыңыз.",
       ru:"Командный квиз за чашкой кофе два раза в месяц. Приходите с друзьями или присоединяйтесь к команде на месте."}}
  ],

  /* ---------------------------------------------------------------
     CLASSES. sessions: day (Sunday=0 … Saturday=6), start, end.
     Use groups:[{name, sessions}] when a class has several groups.
     per: month | term | lesson | course
     --------------------------------------------------------------- */
  courses: [
    {id:"arabic", price:null, per:"month",
     title:{en:"Arabic", kk:"Араб тілі", ru:"Арабский язык"},
     audience:null,
     description:{en:"Arabic lessons every Sunday evening: reading, writing and everyday conversation in a friendly group.",
       kk:"Әр жексенбі кешке араб тілі сабақтары: оқу, жазу және күнделікті сөйлесу, достық ортада.",
       ru:"Уроки арабского каждое воскресенье вечером: чтение, письмо и разговорная речь в дружной группе."},
     sessions:[{day:0,start:"18:00",end:"20:00"}]},

    {id:"kazakh", price:null, per:"month",
     title:{en:"Kazakh language", kk:"Қазақ тілі", ru:"Казахский язык"},
     audience:{en:"Children", kk:"Балалар", ru:"Дети"},
     description:{en:"Speaking, reading and writing in Kazakh, taught through games, songs and stories. Group lessons on Friday and Saturday mornings, plus small groups during the week.",
       kk:"Ойын, ән және ертегі арқылы қазақша сөйлеуге, оқуға және жазуға үйретеміз. Жұма мен сенбі күндері таңертең топтық сабақтар, апта ішінде шағын топтар.",
       ru:"Учим говорить, читать и писать по-казахски через игры, песни и сказки. Групповые занятия в пятницу и субботу утром, а также мини-группы в течение недели."},
     sessions:[{day:5,start:"09:00",end:"11:00"},{day:6,start:"09:00",end:"11:00"},{day:0,start:"17:00",end:"18:00"},{day:3,start:"16:00",end:"17:00"}]},

    {id:"math", price:null, per:"month",
     title:{en:"Maths", kk:"Математика", ru:"Математика"},
     audience:{en:"School children, Year 2 to Year 9", kk:"Мектеп оқушылары, Year 2 – Year 9", ru:"Школьники, Year 2 – Year 9"},
     description:{en:"Maths lessons in small groups by school year. Choose your child’s year to see the lesson times.",
       kk:"Оқу жылы бойынша шағын топтарда математика сабақтары. Сабақ уақытын көру үшін балаңыздың оқу жылын таңдаңыз.",
       ru:"Занятия математикой в мини-группах по годам обучения. Выберите год обучения ребёнка, чтобы увидеть время занятий."},
     sessions:[],
     groups:[
       {name:"Year 2",sessions:[{day:3,start:"16:00",end:"17:00"}]},
       {name:"Year 3",sessions:[{day:1,start:"18:00",end:"19:00"},{day:3,start:"18:00",end:"19:00"},{day:4,start:"15:00",end:"16:00"},{day:4,start:"16:00",end:"17:00"},{day:6,start:"11:00",end:"12:00"},{day:6,start:"18:00",end:"19:00"}]},
       {name:"Year 4",sessions:[{day:2,start:"18:00",end:"19:00"}]},
       {name:"Year 5",sessions:[{day:1,start:"17:00",end:"18:00"},{day:2,start:"15:30",end:"17:30"},{day:3,start:"17:00",end:"18:00"},{day:5,start:"11:00",end:"12:00"}]},
       {name:"Year 6",sessions:[{day:0,start:"15:00",end:"17:00"},{day:1,start:"16:00",end:"17:00"},{day:3,start:"15:00",end:"16:00"}]},
       {name:"Year 7",sessions:[{day:5,start:"13:00",end:"14:00"}]},
       {name:"Year 8",sessions:[{day:0,start:"18:00",end:"19:00"}]},
       {name:"Year 9",sessions:[{day:5,start:"14:00",end:"15:00"},{day:6,start:"12:00",end:"13:00"}]}
     ]}
  ],

  /* Photos: {src:"assets/img/photos/file.jpg", caption:{en,kk,ru}} */
  photos: []
};
