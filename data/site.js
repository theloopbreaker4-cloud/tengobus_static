/*
 * All site content lives here: texts in three languages, routes, services, photos, video, contacts.
 * Each text is { en, ru, ka }. Photos are stored in media/photos (webp, two sizes: -640 and -1200).
 * Photo credits are required by the CC BY / CC BY-SA licenses and are shown in the footer.
 */
window.siteContent = {
  brand: "Go Georgia",
  siteUrl: "https://promo.gogeorgia.vip/",
  platformUrl: "https://gogeorgia.vip/",
  defaultLang: "en",
  languages: [
    { code: "en", label: "EN", name: "English" },
    { code: "ru", label: "RU", name: "Русский" },
    { code: "ka", label: "KA", name: "ქართული" }
  ],

  contacts: {
    phone: "+995 571 271 917",
    whatsapp: "995571271917",
    email: "tengizbabalashvili@gmail.com",
    telegram: "",
    instagram: ""
  },

  seo: {
    title: {
      en: "Go Georgia | Bus and Car Tours, Transfers from Tbilisi",
      ru: "Go Georgia | Туры по Грузии на автобусе и машине, трансферы из Тбилиси",
      ka: "Go Georgia | ტურები ავტობუსით და მანქანით, ტრანსფერები თბილისიდან"
    },
    description: {
      en: "Day trips and multi-day tours across Georgia by bus or crossover: Kazbegi, Kakheti, Mtskheta. Bus rental, car with driver and transfers from Tbilisi.",
      ru: "Однодневные и многодневные туры по Грузии на автобусе или кроссовере: Казбеги, Кахетия, Мцхета. Аренда автобуса, машина с водителем и трансферы из Тбилиси.",
      ka: "ერთდღიანი და მრავალდღიანი ტურები საქართველოში ავტობუსით ან კროსოვერით: ყაზბეგი, კახეთი, მცხეთა. ავტობუსის ქირაობა, მანქანა მძღოლით და ტრანსფერები თბილისიდან."
    },
    locale: { en: "en_US", ru: "ru_RU", ka: "ka_GE" }
  },

  ui: {
    nav: {
      routes: { en: "Routes", ru: "Маршруты", ka: "მარშრუტები" },
      services: { en: "Services", ru: "Услуги", ka: "სერვისები" },
      how: { en: "How it works", ru: "Как это работает", ka: "როგორ მუშაობს" },
      gallery: { en: "Photos", ru: "Фото", ka: "ფოტო" },
      contacts: { en: "Contacts", ru: "Контакты", ka: "კონტაქტი" }
    },
    hero: {
      eyebrow: { en: "Tours and transport from Tbilisi", ru: "Туры и транспорт из Тбилиси", ka: "ტურები და ტრანსპორტი თბილისიდან" },
      title: { en: "Georgia at an easy pace, with a driver who knows the road", ru: "Грузия в спокойном темпе, с водителем, который знает дорогу", ka: "საქართველო მშვიდ რიტმში, მძღოლთან ერთად, რომელმაც გზა კარგად იცის" },
      text: { en: "Mountains, wine valleys and old monasteries. Day trips and longer routes for families, friends and groups.", ru: "Горы, винные долины и древние монастыри. Однодневные поездки и маршруты подольше для семей, друзей и групп.", ka: "მთები, ღვინის ხეობები და ძველი მონასტრები. ერთდღიანი და უფრო გრძელი მარშრუტები ოჯახებისთვის, მეგობრებისთვის და ჯგუფებისთვის." },
      whatsapp: { en: "Write on WhatsApp", ru: "Написать в WhatsApp", ka: "მოგვწერეთ WhatsApp-ში" },
      routes: { en: "See routes", ru: "Смотреть маршруты", ka: "მარშრუტების ნახვა" }
    },
    facts: [
      { value: "3", label: { en: "classic routes", ru: "классических маршрута", ka: "კლასიკური მარშრუტი" } },
      { value: "4", label: { en: "ways to travel", ru: "формата поездок", ka: "მოგზაურობის ფორმატი" } },
      { value: "25–155", label: { en: "km from Tbilisi", ru: "км от Тбилиси", ka: "კმ თბილისიდან" } }
    ],
    routes: {
      eyebrow: { en: "Routes", ru: "Маршруты", ka: "მარშრუტები" },
      title: { en: "Where we go most often", ru: "Куда ездим чаще всего", ka: "სად მივდივართ ყველაზე ხშირად" },
      text: { en: "Every route can be changed: add a stop, stay longer, or combine two regions in one trip.", ru: "Любой маршрут можно изменить: добавить остановку, задержаться подольше или объединить два региона в одну поездку.", ka: "ნებისმიერი მარშრუტის შეცვლა შეიძლება: დაამატეთ გაჩერება, დარჩით დიდხანს ან გააერთიანეთ ორი რეგიონი ერთ მოგზაურობაში." },
      fromTbilisi: { en: "from Tbilisi", ru: "от Тбилиси", ka: "თბილისიდან" },
      km: { en: "km", ru: "км", ka: "კმ" },
      ask: { en: "Ask about this route", ru: "Спросить про маршрут", ka: "მარშრუტზე კითხვა" }
    },
    services: {
      eyebrow: { en: "Services", ru: "Услуги", ka: "სერვისები" },
      title: { en: "Trips and transport for any group", ru: "Поездки и транспорт для любой группы", ka: "მოგზაურობა და ტრანსპორტი ნებისმიერი ჯგუფისთვის" }
    },
    how: {
      eyebrow: { en: "How it works", ru: "Как это работает", ka: "როგორ მუშაობს" },
      title: { en: "Three messages to a booked trip", ru: "Три сообщения до готовой поездки", ka: "სამი შეტყობინება მზა მოგზაურობამდე" },
      steps: [
        { title: { en: "Write to us", ru: "Напишите нам", ka: "მოგვწერეთ" }, text: { en: "Date, number of people and where you want to go. A rough idea is enough.", ru: "Дата, сколько человек и куда хочется. Достаточно примерной идеи.", ka: "თარიღი, მგზავრების რაოდენობა და სად გსურთ წასვლა. საკმარისია მიახლოებითი იდეა." } },
        { title: { en: "Agree on the plan", ru: "Согласуем план", ka: "შევთანხმდებით გეგმაზე" }, text: { en: "We suggest the route, the vehicle and the price, and confirm the free seats.", ru: "Предложим маршрут, транспорт и цену, подтвердим свободные места.", ka: "შემოგთავაზებთ მარშრუტს, ტრანსპორტს და ფასს, დაგიდასტურებთ თავისუფალ ადგილებს." } },
        { title: { en: "Hit the road", ru: "В путь", ka: "გზას ვადგებით" }, text: { en: "We meet you at the agreed place and time, and bring you back after the trip.", ru: "Встречаем в условленном месте и времени, после поездки привозим обратно.", ka: "შეგხვდებით შეთანხმებულ ადგილას და დროს, მოგზაურობის შემდეგ კი დაგაბრუნებთ." } }
      ]
    },
    gallery: {
      eyebrow: { en: "Photos", ru: "Фото", ka: "ფოტო" },
      title: { en: "Along the way", ru: "По дороге", ka: "გზაში" }
    },
    video: {
      eyebrow: { en: "Video", ru: "Видео", ka: "ვიდეო" },
      title: { en: "The Georgian Military Road", ru: "Военно-Грузинская дорога", ka: "საქართველოს სამხედრო გზა" },
      text: { en: "A travel video by other travellers about the road to Kazbegi. It opens on YouTube.", ru: "Видео путешественников о дороге в Казбеги. Откроется на YouTube.", ka: "მოგზაურების ვიდეო ყაზბეგის გზის შესახებ. გაიხსნება YouTube-ზე." },
      watch: { en: "Watch on YouTube", ru: "Смотреть на YouTube", ka: "ნახვა YouTube-ზე" }
    },
    contacts: {
      eyebrow: { en: "Contacts", ru: "Контакты", ka: "კონტაქტი" },
      title: { en: "Tell us the date, we'll suggest the route", ru: "Назовите дату, а маршрут предложим мы", ka: "გვითხარით თარიღი, მარშრუტს ჩვენ შემოგთავაზებთ" },
      text: { en: "Write or call: we'll check the dates and free seats and get back to you with the details.", ru: "Напишите или позвоните: проверим даты и свободные места и ответим с деталями.", ka: "მოგვწერეთ ან დაგვირეკეთ: გადავამოწმებთ თარიღებს და თავისუფალ ადგილებს და დეტალებით გიპასუხებთ." },
      phone: { en: "Phone", ru: "Телефон", ka: "ტელეფონი" },
      email: { en: "E-mail", ru: "E-mail", ka: "ელ-ფოსტა" },
      copy: { en: "Copy", ru: "Копировать", ka: "კოპირება" },
      copied: { en: "Copied", ru: "Скопировано", ka: "დაკოპირდა" }
    },
    footer: {
      lead: { en: "Tours, transfers and transport rental across Georgia.", ru: "Туры, трансферы и аренда транспорта по Грузии.", ka: "ტურები, ტრანსფერები და ტრანსპორტის ქირაობა საქართველოში." },
      platform: { en: "More about Georgia on gogeorgia.vip", ru: "Больше о Грузии на gogeorgia.vip", ka: "მეტი საქართველოზე: gogeorgia.vip" },
      credits: { en: "Photos", ru: "Фото", ka: "ფოტო" },
      rights: { en: "All rights reserved.", ru: "Все права защищены.", ka: "ყველა უფლება დაცულია." },
      top: { en: "Back to top", ru: "Наверх", ka: "ზემოთ" }
    },
    menu: { en: "Menu", ru: "Меню", ka: "მენიუ" },
    theme: { en: "Switch theme", ru: "Сменить тему", ka: "თემის შეცვლა" }
  },

  routes: [
    {
      id: "kazbegi",
      photo: "kazbegi-gergeti",
      title: { en: "Kazbegi", ru: "Казбеги", ka: "ყაზბეგი" },
      text: {
        en: "Up the Georgian Military Road to Gergeti Trinity Church under Mount Kazbek, 5,054 m.",
        ru: "Вверх по Военно-Грузинской дороге к церкви Гергети у подножия Казбека, 5054 м.",
        ka: "საქართველოს სამხედრო გზით გერგეტის სამებამდე, მყინვარწვერის ძირას, 5054 მ."
      },
      distance: 155,
      duration: { en: "≈ 3 h", ru: "≈ 3 ч", ka: "≈ 3 სთ" },
      stops: [
        { en: "Zhinvali", ru: "Жинвали", ka: "ჟინვალი" },
        { en: "Ananuri", ru: "Ананури", ka: "ანანური" },
        { en: "Gudauri", ru: "Гудаури", ka: "გუდაური" },
        { en: "Gergeti", ru: "Гергети", ka: "გერგეტი" }
      ]
    },
    {
      id: "kakheti",
      photo: "kakheti-sighnaghi",
      title: { en: "Kakheti", ru: "Кахетия", ka: "კახეთი" },
      text: {
        en: "Wine country: the walled town of Sighnaghi, Bodbe Monastery, wineries and views of the Alazani Valley.",
        ru: "Винный край: Сигнахи за крепостной стеной, монастырь Бодбе, винодельни и виды на Алазанскую долину.",
        ka: "ღვინის მხარე: გალავნიანი სიღნაღი, ბოდბის მონასტერი, მარნები და ალაზნის ველის ხედები."
      },
      distance: 115,
      duration: { en: "≈ 2 h", ru: "≈ 2 ч", ka: "≈ 2 სთ" },
      stops: [
        { en: "Bodbe", ru: "Бодбе", ka: "ბოდბე" },
        { en: "Sighnaghi", ru: "Сигнахи", ka: "სიღნაღი" },
        { en: "Winery", ru: "Винодельня", ka: "მარანი" },
        { en: "Alazani Valley", ru: "Алазанская долина", ka: "ალაზნის ველი" }
      ]
    },
    {
      id: "mtskheta",
      photo: "mtskheta-jvari",
      title: { en: "Mtskheta", ru: "Мцхета", ka: "მცხეთა" },
      text: {
        en: "The ancient capital, a UNESCO site: Jvari above the river confluence and Svetitskhoveli Cathedral.",
        ru: "Древняя столица под охраной ЮНЕСКО: Джвари над слиянием рек и собор Светицховели.",
        ka: "ძველი დედაქალაქი, იუნესკოს ძეგლი: ჯვარი მდინარეების შესართავთან და სვეტიცხოვლის ტაძარი."
      },
      distance: 25,
      duration: { en: "≈ 30 min", ru: "≈ 30 мин", ka: "≈ 30 წთ" },
      stops: [
        { en: "Jvari", ru: "Джвари", ka: "ჯვარი" },
        { en: "Svetitskhoveli", ru: "Светицховели", ka: "სვეტიცხოველი" },
        { en: "Samtavro", ru: "Самтавро", ka: "სამთავრო" }
      ]
    }
  ],

  services: [
    {
      icon: "bus",
      title: { en: "Bus tours", ru: "Автобусные туры", ka: "ავტობუსის ტურები" },
      text: { en: "Group trips on our routes or on a route you choose.", ru: "Групповые поездки по нашим маршрутам или по тому, который выберете вы.", ka: "ჯგუფური მოგზაურობა ჩვენი მარშრუტებით ან თქვენ მიერ არჩეულით." }
    },
    {
      icon: "crossover",
      title: { en: "Crossover tours", ru: "Туры на кроссоверах", ka: "ტურები კროსოვერებით" },
      text: { en: "For small groups and mountain roads where a big bus doesn't go.", ru: "Для небольших групп и горных дорог, куда большой автобус не проедет.", ka: "მცირე ჯგუფებისთვის და მთის გზებისთვის, სადაც დიდი ავტობუსი ვერ გაივლის." }
    },
    {
      icon: "rentalBus",
      title: { en: "Bus rental", ru: "Аренда автобуса", ka: "ავტობუსის ქირაობა" },
      text: { en: "With a driver for tours, transfers, weddings, corporate events and group outings.", ru: "С водителем для туров, трансферов, свадеб, корпоративов и групповых выездов.", ka: "მძღოლით: ტურებისთვის, ტრანსფერებისთვის, ქორწილებისთვის, კორპორატიული და ჯგუფური გასვლებისთვის." }
    },
    {
      icon: "car",
      title: { en: "Car with driver", ru: "Машина с водителем", ka: "მანქანა მძღოლით" },
      text: { en: "Transfers, private trips and business routes.", ru: "Трансферы, частные поездки и деловые маршруты.", ka: "ტრანსფერები, კერძო მოგზაურობები და საქმიანი მარშრუტები." }
    }
  ],

  // order matters: the first three are shown large on wide screens
  gallery: [
    { photo: "gergeti-pasture", caption: { en: "Pasture below Gergeti", ru: "Пастбище под Гергети", ka: "საძოვარი გერგეტის ქვემოთ" } },
    { photo: "ananuri", caption: { en: "Ananuri fortress on the Military Road", ru: "Крепость Ананури на Военно-Грузинской дороге", ka: "ანანურის ციხე სამხედრო გზაზე" } },
    { photo: "tbilisi-narikala", caption: { en: "Narikala above old Tbilisi", ru: "Нарикала над старым Тбилиси", ka: "ნარიყალა ძველი თბილისის თავზე" } },
    { photo: "sighnaghi-car", caption: { en: "A street in Sighnaghi", ru: "Улочка в Сигнахи", ka: "სიღნაღის ქუჩა" } }
  ],

  video: {
    youtubeId: "sC9pU38v8Y0",
    url: "https://www.youtube.com/watch?v=sC9pU38v8Y0",
    author: "Sean and Emily"
  },

  credits: [
    { photo: "hero-military-road", author: "Vyacheslav Argenberg", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Sioni,_Georgian_Military_Road,_Khevi,_Georgia.jpg" },
    { photo: "kazbegi-gergeti", author: "Braveheart", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Gergeti_Trinity_Church_and_Mt._Kazbeg_01.jpg" },
    { photo: "kakheti-sighnaghi", author: "Bernard Gagnon", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:View_of_Sighnaghi_02.jpg" },
    { photo: "mtskheta-jvari", author: "Bernard Gagnon", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Jvari_Monastery_01.jpg" },
    { photo: "gergeti-pasture", author: "Vyacheslav Argenberg", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Gergeti_Trinity_Church,_Mountain_pasture,_Georgia.jpg" },
    { photo: "ananuri", author: "Bernard Gagnon", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Ananuri_Fortress_02.jpg" },
    { photo: "tbilisi-narikala", author: "Diego Delso", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Narikala,_Tiflis,_Georgia,_2016-09-29,_DD_91.jpg" },
    { photo: "sighnaghi-car", author: "Bernard Gagnon", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Colourful_car_in_Sighnaghi_01.jpg" }
  ]
};
