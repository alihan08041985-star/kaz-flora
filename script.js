const plants = [
    // --- ШӨЛ ЖӘНЕ ДАЛА ӨСІМДІКТЕРІ (1-10) ---
    { 
        id: 1, 
        nameKz: "Шренк қызғалдағы", nameEn: "Schrenk's Tulip", 
        descKz: "Қазақстанның Қызыл кітабына енген, қызғалдақтардың атасы.",
        descEn: "A rare wild tulip, the ancestor of many modern varieties.",
        waterLimit: 2, sunNeed: true, height: "15-40 см",
        regionKz: "Орталық Қазақстан", regionEn: "Central Kazakhstan"
    },
    { 
        id: 2, 
        nameKz: "Қара сексеуіл", nameEn: "Black Saxaul", 
        descKz: "Шөлді аймақтарда құмды тоқтататын, сусыздыққа өте төзімді ағаш.",
        descEn: "A desert tree essential for preventing sand erosion, very drought-resistant.",
        waterLimit: 1, sunNeed: true, height: "3-7 м",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 3, 
        nameKz: "Адыраспан", nameEn: "Harmala", 
        descKz: "Дәрілік қасиеті бар, микробтарды өлтіретін улы өсімдік.",
        descEn: "A medicinal and toxic plant used for its disinfectant properties.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Шөлді және далалық", regionEn: "Desert and Steppe"
    },
    { 
        id: 4, 
        nameKz: "Жантақ", nameEn: "Camel Thorn", 
        descKz: "Түйелердің сүйікті асы, тамыры өте тереңге (20-30 м) кетеді.",
        descEn: "A common desert plant with incredibly deep roots used for camel feed.",
        waterLimit: 1, sunNeed: true, height: "50-100 см",
        regionKz: "Бүкіл Қазақстан шөлдері", regionEn: "All KZ Deserts"
    },
    { 
        id: 5, 
        nameKz: "Жусан", nameEn: "Wormwood", 
        descKz: "Қазақ даласының символы, дәрілік және хош иісті өсімдік.",
        descEn: "A symbol of the Kazakh steppe, known for its strong aroma and medicine.",
        waterLimit: 2, sunNeed: true, height: "20-80 см",
        regionKz: "Барлық далалық аймақтар", regionEn: "All Steppe regions"
    },
    { 
        id: 6, 
        nameKz: "Ақ сексеуіл", nameEn: "White Saxaul", 
        descKz: "Құмды жерлерде өсетін, қабығы ақшыл сексеуіл түрі.",
        descEn: "A type of saxaul with light bark that thrives in sandy soils.",
        waterLimit: 1, sunNeed: true, height: "2-5 м",
        regionKz: "Мойынқұм, Қызылқұм", regionEn: "Moyinkum, Kyzylkum"
    },
    { 
        id: 7, 
        nameKz: "Жыңғыл", nameEn: "Tamarisk", 
        descKz: "Тұзды топырақтарда өсетін, гүлдері ақшыл-қызғылт бұта.",
        descEn: "A shrub that grows in saline soils with delicate pink flowers.",
        waterLimit: 2, sunNeed: true, height: "1-4 м",
        regionKz: "Балқаш, Каспий маңы", regionEn: "Balkhash, Caspian"
    },
    { 
        id: 8, 
        nameKz: "Қараған", nameEn: "Caragana", 
        descKz: "Тікенді, сары гүлді, құрғақшылыққа төзімді бұта.",
        descEn: "A thorny, yellow-flowering shrub resistant to drought.",
        waterLimit: 3, sunNeed: true, height: "1.5-2 м",
        regionKz: "Дала және тау беткейлері", regionEn: "Steppes and Slopes"
    },
    { 
        id: 9, 
        nameKz: "Тарбақ шөртік", nameEn: "Salsola", 
        descKz: "Шөлді жерлерде өсетін, мал азығына жарамды өсімдік.",
        descEn: "A desert plant suitable for livestock forage.",
        waterLimit: 1, sunNeed: true, height: "10-40 см",
        regionKz: "Маңғыстау, Үстірт", regionEn: "Mangystau, Ustyurt"
    },
    { 
        id: 10, 
        nameKz: "Қаңбақ", nameEn: "Tumbleweed", 
        descKz: "Күзде тамырынан үзіліп, желмен домалап тұқымын шашады.",
        descEn: "A plant that breaks off in autumn and rolls with the wind to spread seeds.",
        waterLimit: 2, sunNeed: true, height: "30-100 см",
        regionKz: "Оңтүстік және Батыс", regionEn: "South and West"
    },

    // --- ТАУ ЖӘНЕ ОРМАН ӨСІМДІКТЕРІ (11-20) ---
    { 
        id: 11, 
        nameKz: "Шренк шыршасы", nameEn: "Schrenk's Spruce", 
        descKz: "Тянь-Шань тауларының символы, мәңгі жасыл ағаш.",
        descEn: "A symbol of the Tian Shan mountains, an evergreen tree.",
        waterLimit: 3, sunNeed: false, height: "40-60 м",
        regionKz: "Іле Алатауы, Тянь-Шань", regionEn: "Ile Alatau, Tian Shan"
    },
    { 
        id: 12, 
        nameKz: "Сиверс алмасы", nameEn: "Sievers Apple", 
        descKz: "Әлемдегі барлық үй алмаларының генетикалық атасы.",
        descEn: "The genetic ancestor of all domestic apple varieties.",
        waterLimit: 3, sunNeed: true, height: "5-12 м",
        regionKz: "Жетісу, Алматы облыстары", regionEn: "Zhetysu, Almaty regions"
    },
    { 
        id: 13, 
        nameKz: "Алтай едельвейсі", nameEn: "Altai Edelweiss", 
        descKz: "Биік таудың қия беткейлерінде өсетін төзімді гүл.",
        descEn: "A flower growing on steep mountain slopes, a symbol of resilience.",
        waterLimit: 2, sunNeed: true, height: "10-25 см",
        regionKz: "Алтай, Сауыр таулары", regionEn: "Altai, Sauyr mountains"
    },
    { 
        id: 14, 
        nameKz: "Кәдімгі арша", nameEn: "Common Juniper", 
        descKz: "Ауаны тазартатын, емдік қылқанжапырақты бұта.",
        descEn: "A coniferous shrub that purifies the air.",
        waterLimit: 2, sunNeed: true, height: "1-3 м",
        regionKz: "Таулы аймақтар", regionEn: "Mountainous regions"
    },
    { 
        id: 15, 
        nameKz: "Аққайың", nameEn: "White Birch", 
        descKz: "Солтүстік орманды алқаптардың негізгі ағашы.",
        descEn: "The main tree species in the forest-steppe zones.",
        waterLimit: 4, sunNeed: true, height: "10-20 м",
        regionKz: "Солтүстік, Шығыс Қазақстан", regionEn: "North, East Kazakhstan"
    },
    { 
        id: 16, 
        nameKz: "Көктерек", nameEn: "Aspen", 
        descKz: "Жапырақтары ең кішкене желге де дірілдейтін тез өскіш ағаш.",
        descEn: "A fast-growing tree with leaves that tremble in the breeze.",
        waterLimit: 5, sunNeed: true, height: "15-25 м",
        regionKz: "Орманды-дала белдемдері", regionEn: "Forest-steppe zones"
    },
    { 
        id: 17, 
        nameKz: "Тау сағызы", nameEn: "Mountain Rubber", 
        descKz: "Тамырында табиғи каучук бар сирек өсімдік.",
        descEn: "A rare plant from the Karatau range containing natural rubber.",
        waterLimit: 1, sunNeed: true, height: "30-50 см",
        regionKz: "Қаратау жотасы", regionEn: "Karatau range"
    },
    { 
        id: 18, 
        nameKz: "Іле бөріқарақаты", nameEn: "Ili Barberry", 
        descKz: "Тікенді бұта, жидектері тағамға қолданылады.",
        descEn: "A thorny shrub whose berries are used in cooking.",
        waterLimit: 2, sunNeed: true, height: "1.5-2 м",
        regionKz: "Іле, Жетісу Алатауы", regionEn: "Ili, Zhetysu Alatau"
    },
    { 
        id: 19, 
        nameKz: "Марал оты", nameEn: "Rhaponticum", 
        descKz: "Адамға күш-қуат беретін таудың дәрілік өсімдігі.",
        descEn: "A medicinal mountain plant known for boosting strength.",
        waterLimit: 3, sunNeed: false, height: "60-150 см",
        regionKz: "Алтай таулары", regionEn: "Altai mountains"
    },
    { 
        id: 20, 
        nameKz: "Кәдімгі қарағай", nameEn: "Scots Pine", 
        descKz: "Бурабай ормандарының негізгі ағашы.",
        descEn: "The basis of forests like Burabay.",
        waterLimit: 2, sunNeed: true, height: "20-35 м",
        regionKz: "Солтүстік, Орталық Қазақстан", regionEn: "North, Central Kazakhstan"
    },

    // --- ДӘРІЛІК ӨСІМДІКТЕР (21-30) ---
    { 
        id: 21, 
        nameKz: "Дәрілік түймедақ", nameEn: "Chamomile", 
        descKz: "Антисептикалық қасиеті бар ең танымал дәрілік гүл.",
        descEn: "The most famous medicinal flower with antiseptic properties.",
        waterLimit: 3, sunNeed: true, height: "20-40 см",
        regionKz: "Барлық аймақтар", regionEn: "All regions"
    },
    { 
        id: 22, 
        nameKz: "Итмұрын", nameEn: "Rosehip", 
        descKz: "С дәруменіне өте бай пайдалы бұта.",
        descEn: "A shrub very rich in vitamins, especially vitamin C.",
        waterLimit: 3, sunNeed: true, height: "1.5-2.5 м",
        regionKz: "Тау мен өзен аңғарлары", regionEn: "Mountains and valleys"
    },
    { 
        id: 23, 
        nameKz: "Жалбыз", nameEn: "Mint", 
        descKz: "Хош иісті, тыныштандыратын қасиеті бар өсімдік.",
        descEn: "An aromatic plant with calming properties.",
        waterLimit: 5, sunNeed: false, height: "30-80 см",
        regionKz: "Ылғалды жерлер", regionEn: "Wetlands"
    },
    { 
        id: 24, 
        nameKz: "Киікоты", nameEn: "Oregano", 
        descKz: "Дәмдеуіш және дәрі ретінде қолданылатын шөп.",
        descEn: "A useful herb used both as a spice and as medicine.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Тау беткейлері", regionEn: "Mountain slopes"
    },
    { 
        id: 25, 
        nameKz: "Шайшөп", nameEn: "St. John's Wort", 
        descKz: "Жүз ауруға ем болатын сары гүлді өсімдік.",
        descEn: "A yellow-flowering medicinal plant used for many ailments.",
        waterLimit: 3, sunNeed: true, height: "30-70 см",
        regionKz: "Дала және орман шеті", regionEn: "Steppes and forest edges"
    },
    { 
        id: 26, 
        nameKz: "Жолжелкен", nameEn: "Plantain", 
        descKz: "Жараны жазуға көмектесетін төзімді шөп.",
        descEn: "A resilient herb that helps heal wounds.",
        waterLimit: 4, sunNeed: true, height: "10-40 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 27, 
        nameKz: "Қалақай", nameEn: "Nettle", 
        descKz: "Теріні күйдіретін, бірақ дәруменге бай өсімдік.",
        descEn: "A plant with stinging hairs, yet very rich in vitamins.",
        waterLimit: 5, sunNeed: false, height: "50-150 см",
        regionKz: "Ылғалды, көлеңкелі жерлер", regionEn: "Damp, shaded areas"
    },
    { 
        id: 28, 
        nameKz: "Алтын тамыр", nameEn: "Golden Root", 
        descKz: "Иммунитетті көтеретін сирек тау гүлі.",
        descEn: "A rare mountain flower that boosts immunity.",
        waterLimit: 3, sunNeed: false, height: "10-40 см",
        regionKz: "Алтайдың биік таулары", regionEn: "High Altai mountains"
    },
    { 
        id: 29, 
        nameKz: "Сүйелшөп", nameEn: "Celandine", 
        descKz: "Шырыны тері ауруларын емдейтін улылау өсімдік.",
        descEn: "A plant whose sap is used to treat skin conditions.",
        waterLimit: 3, sunNeed: false, height: "30-80 см",
        regionKz: "Елді мекендер маңы", regionEn: "Near settlements"
    },
    { 
        id: 30, 
        nameKz: "Түйежапырақ", nameEn: "Burdock", 
        descKz: "Ілмекті тұқымдары бар ірі жапырақты өсімдік.",
        descEn: "A medicinal plant with large leaves and hooked seeds.",
        waterLimit: 4, sunNeed: true, height: "60-150 см",
        regionKz: "Солтүстік және Шығыс", regionEn: "North and East"
    },

    // --- АУЫЛ ШАРУАШЫЛЫҒЫ (31-50) ---
    { 
        id: 31, 
        nameKz: "Бидай", nameEn: "Wheat", 
        descKz: "Қазақстанның басты байлығы, нанның негізі.",
        descEn: "The main wealth of Kazakhstan, the basis for bread.",
        waterLimit: 3, sunNeed: true, height: "60-100 см",
        regionKz: "Ақмола, Қостанай", regionEn: "Akmola, Kostanay"
    },
    { 
        id: 32, 
        nameKz: "Күріш", nameEn: "Rice", 
        descKz: "Оңтүстік Қазақстанның негізгі сулы дақылы.",
        descEn: "A crop grown in flooded fields, main crop of South KZ.",
        waterLimit: 6, sunNeed: true, height: "50-120 см",
        regionKz: "Қызылорда облысы", regionEn: "Kyzylorda region"
    },
    { 
        id: 33, 
        nameKz: "Мақта", nameEn: "Cotton", 
        descKz: "Жылы климатты ұнататын 'ақ алтын'.",
        descEn: "A warm-climate crop known as 'white gold'.",
        waterLimit: 5, sunNeed: true, height: "1-1.5 м",
        regionKz: "Түркістан облысы", regionEn: "Turkestan region"
    },
    { 
        id: 34, 
        nameKz: "Күнбағыс", nameEn: "Sunflower", 
        descKz: "Күнге қарап бұрылатын май алынатын өсімдік.",
        descEn: "An oilseed plant that turns toward the sun.",
        waterLimit: 3, sunNeed: true, height: "1.5-2.5 м",
        regionKz: "Шығыс Қазақстан", regionEn: "East Kazakhstan"
    },
    { 
        id: 35, 
        nameKz: "Қант қызылшасы", nameEn: "Sugar Beet", 
        descKz: "Шырынынан қант өндірілетін маңызды дақыл.",
        descEn: "An industrial crop used for sugar production.",
        waterLimit: 4, sunNeed: true, height: "30-50 см",
        regionKz: "Алматы, Жетісу", regionEn: "Almaty, Zhetysu"
    },
    { 
        id: 36, 
        nameKz: "Жүгері", nameEn: "Maize", 
        descKz: "Биік өсетін дәмді дәндері бар дақыл.",
        descEn: "A tall crop used for both feed and food.",
        waterLimit: 4, sunNeed: true, height: "2-3 м",
        regionKz: "Оңтүстік аймақтар", regionEn: "Southern regions"
    },
    { 
        id: 37, 
        nameKz: "Арпа", nameEn: "Barley", 
        descKz: "Құрғақшылыққа төзімді дәнді дақыл.",
        descEn: "A drought-resistant cereal crop.",
        waterLimit: 2, sunNeed: true, height: "50-80 см",
        regionKz: "Далалық аймақтар", regionEn: "Steppe regions"
    },
    { 
        id: 38, 
        nameKz: "Сұлы", nameEn: "Oat", 
        descKz: "Диеталық тағам және мал азығына арналған өсімдік.",
        descEn: "A plant used for dietary food and animal feed.",
        waterLimit: 3, sunNeed: true, height: "60-100 см",
        regionKz: "Солтүстік Қазақстан", regionEn: "North Kazakhstan"
    },
    { 
        id: 39, 
        nameKz: "Соя", nameEn: "Soybean", 
        descKz: "Ақуызға бай бұршақ тұқымдас өсімдік.",
        descEn: "A protein-rich legume.",
        waterLimit: 4, sunNeed: true, height: "50-100 см",
        regionKz: "Оңтүстік-Шығыс", regionEn: "South-East"
    },
    { 
        id: 40, 
        nameKz: "Тары", nameEn: "Millet", 
        descKz: "Қазақ халқының ежелгі мәдени дақылдарының бірі.",
        descEn: "One of the ancient cultivated crops of Kazakhstan.",
        waterLimit: 2, sunNeed: true, height: "50-120 см",
        regionKz: "Ақтөбе, Батыс Қазақстан", regionEn: "Aktobe, West Kazakhstan"
    },
    { 
        id: 41, 
        nameKz: "Өрік ағашы", nameEn: "Apricot Tree", 
        descKz: "Көктемде ерте гүлдейтін тәтті жемісті ағаш.",
        descEn: "A tree that blooms early and produces sweet fruit.",
        waterLimit: 3, sunNeed: true, height: "3-6 м",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 42, 
        nameKz: "Шеңгел", nameEn: "Salt Tree", 
        descKz: "Тұзды топырақтарда өсетін қызғылт гүлді бұта.",
        descEn: "A shrub with pink flowers that grows in saline soils.",
        waterLimit: 1, sunNeed: true, height: "1-2 м",
        regionKz: "Шөлді аймақтар", regionEn: "Desert regions"
    },
    { 
        id: 43, 
        nameKz: "Қызылша", nameEn: "Beetroot", 
        descKz: "Тамыры қызыл түсті пайдалы көкөніс.",
        descEn: "A red-rooted vegetable used in cooking.",
        waterLimit: 3, sunNeed: true, height: "30-40 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 44, 
        nameKz: "Сәбіз", nameEn: "Carrot", 
        descKz: "Каротинге бай жер астында пісетін тамыржеміс.",
        descEn: "A root vegetable rich in carotene.",
        waterLimit: 3, sunNeed: true, height: "20-30 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 45, 
        nameKz: "Пияз", nameEn: "Onion", 
        descKz: "Тағамның дәмін келтіретін өткір иісті көкөніс.",
        descEn: "A pungent vegetable that enhances food flavor.",
        waterLimit: 3, sunNeed: true, height: "30-50 см",
        regionKz: "Оңтүстік аймақтар", regionEn: "Southern regions"
    },
    { 
        id: 46, 
        nameKz: "Сарымсақ", nameEn: "Garlic", 
        descKz: "Емдік қасиеті бар ащы көкөніс.",
        descEn: "A pungent vegetable with medicinal properties.",
        waterLimit: 2, sunNeed: true, height: "20-40 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 47, 
        nameKz: "Қарбыз", nameEn: "Watermelon", 
        descKz: "Шөл қандыратын үлкен әрі тәтті бақша дақылы.",
        descEn: "A large sweet crop that quenches thirst.",
        waterLimit: 2, sunNeed: true, height: "Жермен өседі",
        regionKz: "Оңтүстік, Батыс", regionEn: "South, West"
    },
    { 
        id: 48, 
        nameKz: "Қауын", nameEn: "Melon", 
        descKz: "Хош иісті балдай тәтті бақша өнімі.",
        descEn: "A fragrant honey-sweet autumn garden product.",
        waterLimit: 2, sunNeed: true, height: "Жермен өседі",
        regionKz: "Түркістан, Қызылорда", regionEn: "Turkestan, Kyzylorda"
    },
    { 
        id: 49, 
        nameKz: "Қызанақ", nameEn: "Tomato", 
        descKz: "Дәруменге бай шырынды қызыл жеміс.",
        descEn: "A vitamin-rich plant with juicy red fruits.",
        waterLimit: 4, sunNeed: true, height: "50-150 см",
        regionKz: "Жылы аймақтар", regionEn: "Warm regions"
    },
    { 
        id: 50, 
        nameKz: "Қияр", nameEn: "Cucumber", 
        descKz: "95% судан тұратын бау-бақша өнімі.",
        descEn: "A garden product consisting of 95% water.",
        waterLimit: 5, sunNeed: true, height: "Жермен өседі",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    // --- СИРЕК ЖӘНЕ ҚЫЗЫЛ КІТАП ӨСІМДІКТЕРІ (51-70) ---
    { 
        id: 51, 
        nameKz: "Регель қызғалдағы", nameEn: "Regel's Tulip", 
        descKz: "Жапырақтары қатпарлы, өте ерекше көрінетін ежелгі қызғалдақ түрі.",
        descEn: "An ancient species of tulip with unique ribbed leaves.",
        waterLimit: 1, sunNeed: true, height: "10-15 см",
        regionKz: "Шу-Іле таулары", regionEn: "Chu-Ili Mountains"
    },
    { 
        id: 52, 
        nameKz: "Грейг қызғалдағы", nameEn: "Greig's Tulip", 
        descKz: "Қызғалдақтар патшасы деп аталады, жапырақтарында қоңыр дақтары бар.",
        descEn: "Known as the king of tulips, with distinctive mottled leaves.",
        waterLimit: 2, sunNeed: true, height: "20-45 см",
        regionKz: "Түркістан, Жамбыл облыстары", regionEn: "Turkestan, Zhambyl regions"
    },
    { 
        id: 53, 
        nameKz: "Беркара жусаны", nameEn: "Berkara Wormwood", 
        descKz: "Тек Қаратау жотасында ғана өсетін, өте сирек кездесетін эндемик.",
        descEn: "A very rare endemic plant found only in the Karatau range.",
        waterLimit: 2, sunNeed: true, height: "15-30 см",
        regionKz: "Қаратау жотасы", regionEn: "Karatau Range"
    },
    { 
        id: 54, 
        nameKz: "Островский қызғалдағы", nameEn: "Ostrowsky's Tulip", 
        descKz: "Алматы маңындағы тауларда өсетін, ашық қызыл түсті сирек гүл.",
        descEn: "A bright red rare flower growing in the mountains near Almaty.",
        waterLimit: 2, sunNeed: true, height: "15-30 см",
        regionKz: "Іле Алатауы", regionEn: "Ile Alatau"
    },
    { 
        id: 55, 
        nameKz: "Соғды шағаны", nameEn: "Sogdian Ash", 
        descKz: "Шарын шатқалындағы 'Шаған тоғайында' сақталған ежелгі реликті ағаш.",
        descEn: "An ancient relict tree preserved in the Ash Grove of Charyn Canyon.",
        waterLimit: 4, sunNeed: true, height: "20-25 м",
        regionKz: "Шарын өзені аңғары", regionEn: "Charyn River Valley"
    },
    { 
        id: 56, 
        nameKz: "Семенов айдаршөбі", nameEn: "Semenov's Corydalis", 
        descKz: "Таудың жоғарғы белдеуінде өсетін, ақшыл-сары гүлді нәзік өсімдік.",
        descEn: "A delicate plant with pale yellow flowers growing in high mountain zones.",
        waterLimit: 3, sunNeed: false, height: "20-40 см",
        regionKz: "Тянь-Шань таулары", regionEn: "Tian Shan Mountains"
    },
    { 
        id: 57, 
        nameKz: "Қазақстан запыраны", nameEn: "Kazakh Saffron", 
        descKz: "Көктемде қар астынан бірінші болып шығатын нәзік гүл (Крокус).",
        descEn: "A delicate flower (Crocus) that is among the first to bloom in spring.",
        waterLimit: 3, sunNeed: true, height: "10-15 см",
        regionKz: "Оңтүстік Қазақстан таулары", regionEn: "South KZ Mountains"
    },
    { 
        id: 58, 
        nameKz: "Іле ирисі", nameEn: "Ili Iris", 
        descKz: "Іле өзенінің жағалауында өсетін, күлгін түсті әдемі су гүлі.",
        descEn: "A beautiful purple water flower growing along the banks of the Ili River.",
        waterLimit: 5, sunNeed: true, height: "40-70 см",
        regionKz: "Алматы облысы", regionEn: "Almaty Region"
    },
    { 
        id: 59, 
        nameKz: "Алтай гиацинты", nameEn: "Altai Hyacinth", 
        descKz: "Алтай тауларының эндемигі, көгілдір түсті хош иісті гүл.",
        descEn: "Endemic to the Altai mountains, an aromatic blue flower.",
        waterLimit: 3, sunNeed: false, height: "15-25 см",
        regionKz: "Шығыс Қазақстан", regionEn: "East Kazakhstan"
    },
    { 
        id: 60, 
        nameKz: "Тянь-Шань чемерицасы", nameEn: "Tian Shan Hellebore", 
        descKz: "Таулы жайылымдарда өсетін, ірі жапырақты улы өсімдік.",
        descEn: "A large-leaved toxic plant found in mountain pastures.",
        waterLimit: 4, sunNeed: false, height: "60-120 см",
        regionKz: "Биік таулы аймақтар", regionEn: "Alpine zones"
    },
    // --- СӘНДІК ЖӘНЕ БАҚША ГҮЛДЕРІ (61-80) ---
    { 
        id: 61, 
        nameKz: "Раушан", nameEn: "Rose", 
        descKz: "Гүлдердің патшайымы, хош иісі мен сұлулығымен танымал.",
        descEn: "The queen of flowers, famous for its beauty and fragrance.",
        waterLimit: 4, sunNeed: true, height: "50-150 см",
        regionKz: "Бақшалар", regionEn: "Gardens"
    },
    { 
        id: 62, 
        nameKz: "Сүмбілшаш", nameEn: "Hyacinth", 
        descKz: "Ерте көктемде гүлдейтін, шоғырланған гүлдері бар өсімдік.",
        descEn: "A plant with clustered flowers that blooms in early spring.",
        waterLimit: 3, sunNeed: true, height: "20-30 см",
        regionKz: "Гүлзарлар", regionEn: "Flowerbeds"
    },
    { 
        id: 63, 
        nameKz: "Қалампыр", nameEn: "Carnation", 
        descKz: "Түрлі-түсті гүлдері мен өзіндік иісі бар көпжылдық гүл.",
        descEn: "A perennial flower with colorful blooms and a distinct scent.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Батыс және Солтүстік", regionEn: "West and North"
    },
    { 
        id: 64, 
        nameKz: "Нәркес", nameEn: "Narcissus", 
        descKz: "Ортасы сары немесе ақ түсті, көктемгі бақша гүлі.",
        descEn: "A spring garden flower with a yellow or white center.",
        waterLimit: 3, sunNeed: true, height: "25-45 см",
        regionKz: "Оңтүстік бақшалар", regionEn: "Southern gardens"
    },
    { 
        id: 65, 
        nameKz: "Қырмызыгүл", nameEn: "Calendula", 
        descKz: "Сәндік үшін де, емдік мақсатта да егілетін сарғыш гүл.",
        descEn: "An orange flower grown for both decoration and medicine.",
        waterLimit: 3, sunNeed: true, height: "30-50 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 66, 
        nameKz: "Астра", nameEn: "Aster", 
        descKz: "Күзде гүлдейтін, жұлдызша тәрізді түрлі-түсті гүл.",
        descEn: "A colorful star-shaped flower that blooms in autumn.",
        waterLimit: 3, sunNeed: true, height: "20-80 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 67, 
        nameKz: "Хризантема", nameEn: "Chrysanthemum", 
        descKz: "Суыққа төзімді, күз айларында бақшаны нұрландыратын гүл.",
        descEn: "A frost-resistant flower that brightens the garden in autumn.",
        waterLimit: 3, sunNeed: true, height: "30-100 см",
        regionKz: "Қалалық саябақтар", regionEn: "City parks"
    },
    { 
        id: 68, 
        nameKz: "Лалагүл", nameEn: "Lily", 
        descKz: "Үлкен күлтелі, өте әдемі және хош иісті бақша өсімдігі.",
        descEn: "A very beautiful and fragrant garden plant with large petals.",
        waterLimit: 4, sunNeed: false, height: "60-120 см",
        regionKz: "Ылғалды бақшалар", regionEn: "Damp gardens"
    },
    { 
        id: 69, 
        nameKz: "Кекіре", nameEn: "Cornflower", 
        descKz: "Егістіктерде кездесетін ашық көк түсті дала гүлі.",
        descEn: "A bright blue wild flower often found in grain fields.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Солтүстік алқаптар", regionEn: "Northern fields"
    },
    { 
        id: 70, 
        nameKz: "Мақпалгүл", nameEn: "Amaranth", 
        descKz: "Қызыл түсті шоғырланған гүлдері бар, биік өсетін өсімдік.",
        descEn: "A tall plant with clustered red flowers.",
        waterLimit: 3, sunNeed: true, height: "80-150 см",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    // --- ПАЙДАЛЫ БҰТАЛАР МЕН ТАҒАМДЫҚ ӨСІМДІКТЕР (71-100) ---
    { 
        id: 71, 
        nameKz: "Қарақат", nameEn: "Black Currant", 
        descKz: "Жидектері С дәруменіне бай, ылғалды сүйетін бұта.",
        descEn: "A moisture-loving shrub with berries rich in Vitamin C.",
        waterLimit: 4, sunNeed: false, height: "1-1.5 м",
        regionKz: "Шығыс, Солтүстік таулары", regionEn: "East, North mountains"
    },
    { 
        id: 72, 
        nameKz: "Таңқурай", nameEn: "Raspberry", 
        descKz: "Тәтті әрі емдік қасиеті бар жидек беретін тікенді бұта.",
        descEn: "A thorny shrub that produces sweet medicinal berries.",
        waterLimit: 4, sunNeed: false, height: "1-2 м",
        regionKz: "Орманды аймақтар", regionEn: "Forest regions"
    },
    { 
        id: 73, 
        nameKz: "Бүлдірген", nameEn: "Wild Strawberry", 
        descKz: "Орман шетінде өсетін, хош иісті кішкентай қызыл жидек.",
        descEn: "A small, fragrant red berry growing at the edges of forests.",
        waterLimit: 3, sunNeed: false, height: "10-20 см",
        regionKz: "Шығыс, Солтүстік", regionEn: "East, North"
    },
    { 
        id: 74, 
        nameKz: "Қарақат (қызыл)", nameEn: "Red Currant", 
        descKz: "Қышқылтым дәмді, мөлдір қызыл жидектері бар бұта.",
        descEn: "A shrub with translucent red berries and a sour taste.",
        waterLimit: 4, sunNeed: false, height: "1-1.5 м",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 75, 
        nameKz: "Шырғанақ", nameEn: "Sea Buckthorn", 
        descKz: "Өзен бойында өсетін, майы өте пайдалы сарғыш жидекті тікенді бұта.",
        descEn: "A thorny shrub with orange berries whose oil is very beneficial.",
        waterLimit: 4, sunNeed: true, height: "2-5 м",
        regionKz: "Өзен жағалаулары", regionEn: "River banks"
    },
    { 
        id: 76, 
        nameKz: "Бүлдірген (егілмелі)", nameEn: "Strawberry", 
        descKz: "Бақшада өсірілетін, ірі әрі тәтті жидекті өсімдік.",
        descEn: "A large-berried sweet plant cultivated in gardens.",
        waterLimit: 5, sunNeed: true, height: "15-30 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 77, 
        nameKz: "Шеңгел (бұта)", nameEn: "Salt Tree Shrub", 
        descKz: "Тұзды жерлерге төзімді, мал азығына да жарайтын бұта.",
        descEn: "A salt-tolerant shrub also suitable for animal feed.",
        waterLimit: 1, sunNeed: true, height: "1-2 м",
        regionKz: "Шөл және шөлейт", regionEn: "Desert and semi-desert"
    },
    { 
        id: 78, 
        nameKz: "Алхоры", nameEn: "Plum Tree", 
        descKz: "Күлгін немесе сары түсті жеміс беретін бақша ағашы.",
        descEn: "A garden tree that produces purple or yellow fruit.",
        waterLimit: 3, sunNeed: true, height: "3-5 м",
        regionKz: "Оңтүстік, Оңтүстік-Шығыс", regionEn: "South, South-East"
    },
    { 
        id: 79, 
        nameKz: "Шие", nameEn: "Cherry Tree", 
        descKz: "Ащылау-тәтті қызыл жемісі бар, көктемде әдемі гүлдейтін ағаш.",
        descEn: "A tree with sweet-tart red fruit that blooms beautifully in spring.",
        waterLimit: 3, sunNeed: true, height: "3-7 м",
        regionKz: "Орталық, Оңтүстік", regionEn: "Central, South"
    },
    { 
        id: 80, 
        nameKz: "Жүзім", nameEn: "Grapevine", 
        descKz: "Шырмалып өсетін, шоқ-шоқ тәтті жидек беретін жылылықты сүйетін өсімдік.",
        descEn: "A climbing heat-loving plant that produces bunches of sweet berries.",
        waterLimit: 4, sunNeed: true, height: "3-10 м",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 81, 
        nameKz: "Жаңғақ (грек)", nameEn: "Walnut Tree", 
        descKz: "Миға ұқсайтын дәні бар, өте биік және ұзақ жасайтын ағаш.",
        descEn: "A very tall and long-lived tree with brain-shaped nuts.",
        waterLimit: 3, sunNeed: true, height: "15-25 м",
        regionKz: "Оңтүстік тау бөктері", regionEn: "Southern foothills"
    },
    { 
        id: 82, 
        nameKz: "Бадам", nameEn: "Almond Tree", 
        descKz: "Көктемде алғашқылардың бірі болып қызғылт гүл ашатын құрғақшылыққа төзімді ағаш.",
        descEn: "A drought-resistant tree that is among the first to bloom in pink during spring.",
        waterLimit: 2, sunNeed: true, height: "3-6 м",
        regionKz: "Түркістан облысы", regionEn: "Turkestan region"
    },
    { 
        id: 83, 
        nameKz: "Жиде", nameEn: "Oleaster", 
        descKz: "Күміс түсті жапырақтары мен хош иісті кішкентай гүлдері бар, жемісі жеуге жарамды ағаш.",
        descEn: "A tree with silvery leaves and fragrant small flowers; the fruit is edible.",
        waterLimit: 2, sunNeed: true, height: "3-8 м",
        regionKz: "Оңтүстік және Батыс өзен бойлары", regionEn: "South and West riverbanks"
    },
    { 
        id: 84, 
        nameKz: "Алмұрт", nameEn: "Pear Tree", 
        descKz: "Тәтті әрі шырынды жеміс беретін бақша ағашы.",
        descEn: "A garden tree that produces sweet and juicy fruit.",
        waterLimit: 3, sunNeed: true, height: "5-15 м",
        regionKz: "Оңтүстік, Оңтүстік-Шығыс", regionEn: "South, South-East"
    },
    { 
        id: 85, 
        nameKz: "Шегіртке (Акация)", nameEn: "Acacia", 
        descKz: "Хош иісті ақ гүлдері бар, бал беретін жылдам өскіш ағаш.",
        descEn: "A fast-growing honey-producing tree with fragrant white flowers.",
        waterLimit: 2, sunNeed: true, height: "10-20 м",
        regionKz: "Қалалық көшелер мен саябақтар", regionEn: "City streets and parks"
    },
    { 
        id: 86, 
        nameKz: "Емен", nameEn: "Oak", 
        descKz: "Өте мықты әрі ұзақ жасайтын, діңі жуан алып ағаш.",
        descEn: "A very strong and long-lived giant tree with a thick trunk.",
        waterLimit: 3, sunNeed: true, height: "20-40 м",
        regionKz: "Батыс және Солтүстік Қазақстан", regionEn: "West and North Kazakhstan"
    },
    { 
        id: 87, 
        nameKz: "Үйеңкі", nameEn: "Maple", 
        descKz: "Жапырақтары күзде түрлі түске боялатын сәндік ағаш.",
        descEn: "An ornamental tree whose leaves turn various colors in autumn.",
        waterLimit: 3, sunNeed: true, height: "10-25 м",
        regionKz: "Ормандар мен саябақтар", regionEn: "Forests and parks"
    },
    { 
        id: 88, 
        nameKz: "Шаған", nameEn: "Ash Tree", 
        descKz: "Түзу діңді, құрылысқа жарамды мықты ағаш түрі.",
        descEn: "A straight-trunked tree species suitable for construction.",
        waterLimit: 3, sunNeed: true, height: "15-30 м",
        regionKz: "Жайық өзені бойы", regionEn: "Ural River valley"
    },
    { 
        id: 89, 
        nameKz: "Тал (талшын)", nameEn: "Willow", 
        descKz: "Су жағасында өсетін, бұтақтары иілгіш нәзік ағаш.",
        descEn: "A delicate tree with flexible branches that grows near water.",
        waterLimit: 5, sunNeed: false, height: "5-15 м",
        regionKz: "Барлық өзен-көл жағалаулары", regionEn: "All river and lake banks"
    },
    { 
        id: 90, 
        nameKz: "Терек", nameEn: "Poplar", 
        descKz: "Тіп-тік болып биікке өсетін, мамық шашатын жылдам өскіш ағаш.",
        descEn: "A tall, fast-growing tree that scatters fuzz.",
        waterLimit: 5, sunNeed: true, height: "20-35 м",
        regionKz: "Елді мекендер", regionEn: "Settlements"
    },
    { 
        id: 91, 
        nameKz: "Қамыс", nameEn: "Reed", 
        descKz: "Сулы және батпақты жерлерде қалың болып өсетін өсімдік.",
        descEn: "A plant that grows densely in watery and marshy areas.",
        waterLimit: 6, sunNeed: true, height: "2-4 м",
        regionKz: "Көл жағалары", regionEn: "Lake shores"
    },
    { 
        id: 92, 
        nameKz: "Қоға", nameEn: "Cattail", 
        descKz: "Ұшында қоңыр түсті 'мақтасы' бар, сулы жер өсімдігі.",
        descEn: "A water plant with a brown 'fluff' at the tip.",
        waterLimit: 6, sunNeed: false, height: "1-2.5 м",
        regionKz: "Батпақтар", regionEn: "Marshes"
    },
    { 
        id: 93, 
        nameKz: "Тұңғиық (лотос)", nameEn: "Water Lily", 
        descKz: "Су бетінде қалқып өсетін, өте әдемі ірі гүл.",
        descEn: "A very beautiful large flower that grows floating on the water surface.",
        waterLimit: 6, sunNeed: true, height: "Су бетінде",
        regionKz: "Каспий жағалауы, көлдер", regionEn: "Caspian coast, lakes"
    },
    { 
        id: 94, 
        nameKz: "Балдыр (өзендік)", nameEn: "Algae", 
        descKz: "Су астында өсетін, балықтардың мекені мен қорегі.",
        descEn: "Underwater plants that serve as a habitat and food for fish.",
        waterLimit: 7, sunNeed: false, height: "0.5-2 м",
        regionKz: "Барлық су қоймалары", regionEn: "All water bodies"
    },
    { 
        id: 95, 
        nameKz: "Қына", nameEn: "Lichen", 
        descKz: "Тастар мен ағаш қабықтарында өсетін, балдыр мен саңырауқұлақтың симбиозы.",
        descEn: "A symbiosis of algae and fungi growing on rocks and tree bark.",
        waterLimit: 2, sunNeed: false, height: "1-5 см",
        regionKz: "Таулы және орманды жерлер", regionEn: "Mountain and forest areas"
    },
    { 
        id: 96, 
        nameKz: "Мүк", nameEn: "Moss", 
        descKz: "Ылғалды және көлеңкелі жерлерді ұнататын, жерге төселіп өсетін жасыл өсімдік.",
        descEn: "A green plant that grows carpet-like in damp and shaded areas.",
        waterLimit: 5, sunNeed: false, height: "2-10 см",
        regionKz: "Ормандар, дымқыл тастар", regionEn: "Forests, wet rocks"
    },
    { 
        id: 97, 
        nameKz: "Батпақ багульнигі", nameEn: "Wild Rosemary", 
        descKz: "Хош иісті, бірақ басты айналдыратын улылау батпақ өсімдігі.",
        descEn: "A fragrant but slightly toxic marsh plant that can cause dizziness.",
        waterLimit: 6, sunNeed: false, height: "50-100 см",
        regionKz: "Солтүстік батпақтар", regionEn: "Northern marshes"
    },
    { 
        id: 98, 
        nameKz: "Атқонақ", nameEn: "Timothy Grass", 
        descKz: "Жайылымдарда өсетін, құнарлы мал азықтық шөп.",
        descEn: "A nutritious forage grass that grows in pastures.",
        waterLimit: 3, sunNeed: true, height: "40-100 см",
        regionKz: "Далалық аймақтар", regionEn: "Steppe regions"
    },
    { 
        id: 99, 
        nameKz: "Беде", nameEn: "Clover", 
        descKz: "Үш құлақты жапырағы бар, гүлінен бал аралары бал жинайтын өсімдік.",
        descEn: "A plant with trifoliate leaves; bees gather nectar from its flowers.",
        waterLimit: 4, sunNeed: true, height: "20-50 см",
        regionKz: "Шалғындар", regionEn: "Meadows"
    },
    { 
        id: 100, 
        nameKz: "Боз (селеу)", nameEn: "Feather Grass", 
        descKz: "Қазақ даласының символы, желмен тербелетін ұзын қылтанды шөп.",
        descEn: "A symbol of the Kazakh steppe, a grass with long awns that sways in the wind.",
        waterLimit: 2, sunNeed: true, height: "40-80 см",
        regionKz: "Бүкіл дала белдемі", regionEn: "Entire steppe zone"
    },
    // --- ДӘРІЛІК ЖӘНЕ СИРЕК ШӨПТЕР (101-120) ---
    { 
        id: 101, 
        nameKz: "Уылдырық шөп", nameEn: "Duckweed", 
        descKz: "Су бетінде қалқып жүретін, балықтар мен құстардың сүйікті асы.",
        descEn: "Small plants floating on water, a favorite food for fish and birds.",
        waterLimit: 7, sunNeed: true, height: "1-5 мм",
        regionKz: "Тұщы су қоймалары", regionEn: "Freshwater bodies"
    },
    { 
        id: 102, 
        nameKz: "Батпақ шықшөбі", nameEn: "Sundew", 
        descKz: "Жәндіктермен қоректенетін, сирек кездесетін жыртқыш өсімдік.",
        descEn: "A rare carnivorous plant that feeds on insects.",
        waterLimit: 6, sunNeed: false, height: "10-20 см",
        regionKz: "Солтүстік батпақтар", regionEn: "Northern marshes"
    },
    { 
        id: 103, 
        nameKz: "Сары тұңғиық", nameEn: "Yellow Water-Lily", 
        descKz: "Су айдындарын безендіретін, емдік қасиеті бар су гүлі.",
        descEn: "An aquatic plant with yellow flowers and medicinal properties.",
        waterLimit: 7, sunNeed: true, height: "Су бетінде",
        regionKz: "Өзендер мен көлдер", regionEn: "Rivers and lakes"
    },
    { 
        id: 104, 
        nameKz: "Тау жуасы", nameEn: "Mountain Onion", 
        descKz: "Таулы жерде өсетін, дәруменге бай жабайы сарымсақ түрі.",
        descEn: "Wild onion growing in mountains, rich in vitamins.",
        waterLimit: 2, sunNeed: true, height: "20-40 см",
        regionKz: "Тянь-Шань, Алтай", regionEn: "Tian Shan, Altai"
    },
    { 
        id: 105, 
        nameKz: "Аюбалдырған", nameEn: "Cow Parsnip", 
        descKz: "Өте ірі жапырақтары мен гүлшоғыры бар алып шөптесін өсімдік.",
        descEn: "A giant herbaceous plant with massive leaves and umbels.",
        waterLimit: 5, sunNeed: false, height: "1.5-2.5 м",
        regionKz: "Таулы ормандар", regionEn: "Mountain forests"
    },
    { 
        id: 106, 
        nameKz: "Кәдімгі шайқурай", nameEn: "Common Tansy", 
        descKz: "Сары түйме тәрізді гүлдері бар, паразиттерге қарсы қолданылатын шөп.",
        descEn: "A herb with yellow button-like flowers used in traditional medicine.",
        waterLimit: 3, sunNeed: true, height: "40-100 см",
        regionKz: "Далалық аймақтар", regionEn: "Steppe regions"
    },
    { 
        id: 107, 
        nameKz: "Тау сағызы (көксағыз)", nameEn: "Kazakh Dandelion", 
        descKz: "Тамырынан резеңке алынатын, Қазақстанның әйгілі эндемигі.",
        descEn: "A famous endemic dandelion used for rubber production.",
        waterLimit: 2, sunNeed: true, height: "10-30 см",
        regionKz: "Жетісу Алатауы", regionEn: "Zhetysu Alatau"
    },
    { 
        id: 108, 
        nameKz: "Меңдуана", nameEn: "Henbane", 
        descKz: "Өте улы, бірақ медицинада ауырсынуды басу үшін қолданылады.",
        descEn: "Highly toxic but used in medicine as a painkiller.",
        waterLimit: 3, sunNeed: true, height: "30-80 см",
        regionKz: "Арамшөп ретінде барлық жерде", regionEn: "Everywhere as a weed"
    },
    { 
        id: 109, 
        nameKz: "У қорғасын", nameEn: "Aconite", 
        descKz: "Биік тауда өсетін, өте улы, бірақ қатерлі ісікке қарсы қолданылатын гүл.",
        descEn: "A highly toxic mountain flower used in specialized medicine.",
        waterLimit: 4, sunNeed: false, height: "60-120 см",
        regionKz: "Тянь-Шань шыңдары", regionEn: "Tian Shan peaks"
    },
    { 
        id: 110, 
        nameKz: "Қабыршөп", nameEn: "Lungwort", 
        descKz: "Өкпе ауруларына ем болатын, ерте гүлдейтін орман өсімдігі.",
        descEn: "An early-blooming forest plant used to treat lung diseases.",
        waterLimit: 4, sunNeed: false, height: "20-30 см",
        regionKz: "Шығыс Қазақстан ормандары", regionEn: "East KZ forests"
    },

    // --- ОРМАН АҒАШТАРЫ МЕН БҰТАЛАРЫ (111-130) ---
    { 
        id: 111, 
        nameKz: "Балқарағай", nameEn: "Larch", 
        descKz: "Күзде қылқанын төгетін, сүрегі өте мықты қылқанжапырақты ағаш.",
        descEn: "A conifer that sheds its needles in autumn; its wood is very durable.",
        waterLimit: 3, sunNeed: true, height: "20-40 м",
        regionKz: "Алтай таулары", regionEn: "Altai mountains"
    },
    { 
        id: 112, 
        nameKz: "Мамырқайың", nameEn: "Rowan (Mountain Ash)", 
        descKz: "Күзде қызыл жидектерімен көз тартатын әдемі ағаш.",
        descEn: "An ornamental tree known for its bright red autumn berries.",
        waterLimit: 4, sunNeed: true, height: "5-10 м",
        regionKz: "Таулы ормандар", regionEn: "Mountain forests"
    },
    { 
        id: 113, 
        nameKz: "Алтай самырсыны", nameEn: "Siberian Cedar", 
        descKz: "Жаңғақтары пайдалы, ұзақ жасайтын алып ағаш.",
        descEn: "A giant long-lived tree that produces nutritious pine nuts.",
        waterLimit: 3, sunNeed: false, height: "30-40 м",
        regionKz: "Шығыс Қазақстан", regionEn: "East Kazakhstan"
    },
    { 
        id: 114, 
        nameKz: "Майқарағай", nameEn: "Fir", 
        descKz: "Қылқаны жұмсақ, хош иісті май алынатын ағаш.",
        descEn: "A tree with soft needles used for producing aromatic oils.",
        waterLimit: 4, sunNeed: false, height: "30-50 м",
        regionKz: "Тянь-Шань, Алтай", regionEn: "Tian Shan, Altai"
    },
    { 
        id: 115, 
        nameKz: "Шетен", nameEn: "Bird Cherry", 
        descKz: "Ақ гүлді, хош иісті, қара жидек беретін ағаш.",
        descEn: "A fragrant tree with white flowers and small black berries.",
        waterLimit: 5, sunNeed: true, height: "5-10 м",
        regionKz: "Өзен аңғарлары", regionEn: "River valleys"
    },
    { 
        id: 116, 
        nameKz: "Қандыағаш", nameEn: "Alder", 
        descKz: "Сулы жерде өсетін, діңі кескенде қызарып кететін ағаш.",
        descEn: "A moisture-loving tree whose wood turns red when cut.",
        waterLimit: 6, sunNeed: false, height: "10-20 м",
        regionKz: "Солтүстік өзендері", regionEn: "Northern rivers"
    },
    { 
        id: 117, 
        nameKz: "Ырғай", nameEn: "Honeysuckle", 
        descKz: "Жидектері жеуге жарамды, сәндік бұта.",
        descEn: "An ornamental shrub with some species bearing edible berries.",
        waterLimit: 3, sunNeed: false, height: "1-2 м",
        regionKz: "Орман шеттері", regionEn: "Forest edges"
    },
    { 
        id: 118, 
        nameKz: "Жиде (жабайы)", nameEn: "Wild Oleaster", 
        descKz: "Құрғақшылыққа төзімді, күміс жапырақты шөл бұтасы.",
        descEn: "A drought-resistant desert shrub with silvery leaves.",
        waterLimit: 1, sunNeed: true, height: "2-4 м",
        regionKz: "Оңтүстік өзен бойлары", regionEn: "South riverbanks"
    },
    { 
        id: 119, 
        nameKz: "Бөріқарақат (кәдімгі)", nameEn: "Barberry", 
        descKz: "Қышқыл жидектері палауға және дәріге қолданылады.",
        descEn: "Tart berries used in cooking and medicine.",
        waterLimit: 2, sunNeed: true, height: "1-2.5 м",
        regionKz: "Тас лақтар мен беткейлер", regionEn: "Stony slopes"
    },
    { 
        id: 120, 
        nameKz: "Шырғанақ (жабайы)", nameEn: "Wild Sea Buckthorn", 
        descKz: "Жидектерінде майы көп, емдік қасиеті жоғары бұта.",
        descEn: "A shrub with oily berries rich in healing properties.",
        waterLimit: 4, sunNeed: true, height: "2-3 м",
        regionKz: "Жайық, Іле өзендері", regionEn: "Ural, Ili rivers"
    },

    // --- БАҚША ЖӘНЕ ЕГІСТІК ГҮЛДЕРІ (121-140) ---
    { 
        id: 121, 
        nameKz: "Көкнәр (мақсым)", nameEn: "Poppy", 
        descKz: "Даланы қызыл түске бөлейтін, әдемі бірақ тез солатын гүл.",
        descEn: "A beautiful but short-lived red flower of the steppes.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Далалық белдемдер", regionEn: "Steppe zones"
    },
    { 
        id: 122, 
        nameKz: "Шолпаншаш", nameEn: "Maidenhair Fern", 
        descKz: "Ылғалды жартастарда өсетін өте нәзік қырыққұлақ.",
        descEn: "A very delicate fern that grows on damp rocks.",
        waterLimit: 6, sunNeed: false, height: "10-30 см",
        regionKz: "Тау шатқалдары", regionEn: "Mountain canyons"
    },
    { 
        id: 123, 
        nameKz: "Қоңыраугүл", nameEn: "Bellflower", 
        descKz: "Гүлі қоңырауға ұқсайтын нәзік дала өсімдігі.",
        descEn: "A delicate wild plant with bell-shaped flowers.",
        waterLimit: 3, sunNeed: false, height: "20-50 см",
        regionKz: "Шалғындар", regionEn: "Meadows"
    },
    { 
        id: 124, 
        nameKz: "Дермене жусаны", nameEn: "Santonica Wormwood", 
        descKz: "Тек Қазақстанның оңтүстігінде өсетін, құртқа қарсы емдік өсімдік.",
        descEn: "An endemic medicinal plant used for deworming.",
        waterLimit: 1, sunNeed: true, height: "20-40 см",
        regionKz: "Түркістан облысы", regionEn: "Turkestan region"
    },
    { 
        id: 125, 
        nameKz: "Қалампыршөп", nameEn: "Avens", 
        descKz: "Тамырынан қалампыр иісі шығатын дәрілік өсімдік.",
        descEn: "A medicinal plant with roots that smell like cloves.",
        waterLimit: 4, sunNeed: false, height: "30-60 см",
        regionKz: "Орманды алқаптар", regionEn: "Forested areas"
    },
    { 
        id: 126, 
        nameKz: "Мақсыр", nameEn: "Safflower", 
        descKz: "Май алынатын, құрғақшылыққа төзімді техникалық дақыл.",
        descEn: "A drought-resistant oilseed crop.",
        waterLimit: 2, sunNeed: true, height: "60-100 см",
        regionKz: "Оңтүстік егістіктер", regionEn: "Southern fields"
    },
    { 
        id: 127, 
        nameKz: "Зығыр", nameEn: "Flax", 
        descKz: "Талшығынан мата тоқылатын, көк гүлді өсімдік.",
        descEn: "A blue-flowered plant used for fiber and oil.",
        waterLimit: 3, sunNeed: true, height: "30-70 см",
        regionKz: "Солтүстік Қазақстан", regionEn: "North Kazakhstan"
    },
    { 
        id: 128, 
        nameKz: "Қарақұмық", nameEn: "Buckwheat", 
        descKz: "Балды көп беретін, дәнді дақыл.",
        descEn: "A grain crop known for being a great honey source.",
        waterLimit: 4, sunNeed: true, height: "40-80 см",
        regionKz: "Шығыс, Солтүстік", regionEn: "East, North"
    },
    { 
        id: 129, 
        nameKz: "Қоңырбас", nameEn: "Bluegrass", 
        descKz: "Жайылымдардың негізін құрайтын құнарлы шөп.",
        descEn: "A nutritious grass that forms the basis of many pastures.",
        waterLimit: 3, sunNeed: true, height: "20-60 см",
        regionKz: "Бүкіл дала", regionEn: "Entire steppe"
    },
    { 
        id: 130, 
        nameKz: "Қызылмия", nameEn: "Licorice", 
        descKz: "Тамыры тәтті, медицина мен тағамда кеңінен қолданылады.",
        descEn: "A plant with sweet roots used in medicine and sweets.",
        waterLimit: 3, sunNeed: true, height: "50-100 см",
        regionKz: "Батыс, Оңтүстік өзендері", regionEn: "West, South rivers"
    },

    // --- ЕКЗ ОТИКАЛЫҚ ЖӘНЕ БӨЛМЕ ӨСІМДІКТЕРІ (131-150) ---
    { 
        id: 131, 
        nameKz: "Қазтамақ", nameEn: "Geranium", 
        descKz: "Бөлмеде жиі өсірілетін, хош иісті гүл.",
        descEn: "A common indoor plant with aromatic leaves.",
        waterLimit: 3, sunNeed: true, height: "20-40 см",
        regionKz: "Үй жағдайында", regionEn: "Indoors"
    },
    { 
        id: 132, 
        nameKz: "Алое", nameEn: "Aloe Vera", 
        descKz: "Шырыны мың да бір ауруға ем, бөлме өсімдігі.",
        descEn: "A succulent known for its healing medicinal sap.",
        waterLimit: 2, sunNeed: true, height: "30-50 см",
        regionKz: "Үй жағдайында", regionEn: "Indoors"
    },
    { 
        id: 133, 
        nameKz: "Фикус", nameEn: "Ficus", 
        descKz: "Үлкен жылтыр жапырақтары бар, сәндік ағаш.",
        descEn: "An ornamental indoor tree with large glossy leaves.",
        waterLimit: 3, sunNeed: false, height: "50-200 см",
        regionKz: "Офистер мен үйлер", regionEn: "Offices and homes"
    },
    { 
        id: 134, 
        nameKz: "Кактус", nameEn: "Cactus", 
        descKz: "Тікенекті, суды аз қажет ететін шөл өсімдігі.",
        descEn: "A thorny succulent that needs very little water.",
        waterLimit: 1, sunNeed: true, height: "5-100 см",
        regionKz: "Үй жағдайында", regionEn: "Indoors"
    },
    { 
        id: 135, 
        nameKz: "Бегония", nameEn: "Begonia", 
        descKz: "Жапырақтары мен гүлдері өте әдемі бөлме гүлі.",
        descEn: "An indoor plant with beautiful leaves and flowers.",
        waterLimit: 4, sunNeed: false, height: "20-50 см",
        regionKz: "Үй жағдайында", regionEn: "Indoors"
    },
    { 
        id: 136, 
        nameKz: "Лимон ағашы", nameEn: "Lemon Tree", 
        descKz: "Үйде жеміс беретін, цитрус ағашы.",
        descEn: "An indoor citrus tree that can produce real lemons.",
        waterLimit: 4, sunNeed: true, height: "1-2 м",
        regionKz: "Жылыжайлар", regionEn: "Greenhouses"
    },
    { 
        id: 137, 
        nameKz: "Палма", nameEn: "Palm Tree", 
        descKz: "Тропикалық аймақтардың символы, ірі жапырақты ағаш.",
        descEn: "A symbol of the tropics with large fan-like leaves.",
        waterLimit: 4, sunNeed: true, height: "1-5 м",
        regionKz: "Жылыжайлар", regionEn: "Greenhouses"
    },
    { 
        id: 138, 
        nameKz: "Орхидея", nameEn: "Orchid", 
        descKz: "Өте нәзік, ерекше күтімді қажет ететін әсем гүл.",
        descEn: "An exotic and delicate flower that needs special care.",
        waterLimit: 3, sunNeed: false, height: "30-60 см",
        regionKz: "Үй жағдайында", regionEn: "Indoors"
    },
    { 
        id: 139, 
        nameKz: "Сансевьерия", nameEn: "Snake Plant", 
        descKz: "Ауаны өте жақсы тазартатын, төзімді бөлме өсімдігі.",
        descEn: "A very hardy indoor plant known for air purification.",
        waterLimit: 2, sunNeed: false, height: "40-100 см",
        regionKz: "Офистер", regionEn: "Offices"
    },
    { 
        id: 140, 
        nameKz: "Фиалка", nameEn: "Violet", 
        descKz: "Күлгін түсті, барқыт жапырақты кішкентай гүл.",
        descEn: "A small plant with velvety leaves and purple flowers.",
        waterLimit: 3, sunNeed: false, height: "10-20 см",
        regionKz: "Үй жағдайында", regionEn: "Indoors"
    },
    { 
        id: 141, 
        nameKz: "Сарғалдак", nameEn: "Buttercup", 
        descKz: "Жылтыр сары гүлдері бар, ылғалды жерді ұнататын өсімдік.",
        descEn: "A moisture-loving plant with shiny yellow flowers.",
        waterLimit: 4, sunNeed: true, height: "20-50 см",
        regionKz: "Шалғындар", regionEn: "Meadows"
    },
    { 
        id: 142, 
        nameKz: "Ақбас шөп", nameEn: "Whitehead Herb", 
        descKz: "Мал азығына қолданылатын, далалық төзімді шөп.",
        descEn: "A resilient steppe grass used for livestock feed.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Орталық Қазақстан", regionEn: "Central Kazakhstan"
    },
    { 
        id: 143, 
        nameKz: "Мыңжапырақ", nameEn: "Yarrow", 
        descKz: "Қан тоқтататын қасиеті бар, дәрілік өсімдік.",
        descEn: "A medicinal herb known for its blood-clotting properties.",
        waterLimit: 3, sunNeed: true, height: "20-80 см",
        regionKz: "Дала жолдары", regionEn: "Steppe roadsides"
    },
    { 
        id: 144, 
        nameKz: "Сасық кекіре", nameEn: "Stinking Goosefoot", 
        descKz: "Ерекше иісі бар, құмды жерлерде өсетін өсімдік.",
        descEn: "A plant with a distinct smell growing in sandy areas.",
        waterLimit: 2, sunNeed: true, height: "20-50 см",
        regionKz: "Құмды шөлдер", regionEn: "Sandy deserts"
    },
    { 
        id: 145, 
        nameKz: "Қылша", nameEn: "Ephedra", 
        descKz: "Құрамында эфедрин бар, шөлді жердің дәрілік бұтасы.",
        descEn: "A desert shrub containing ephedrine used in medicine.",
        waterLimit: 1, sunNeed: true, height: "30-50 см",
        regionKz: "Тасты беткейлер", regionEn: "Stony slopes"
    },
    { 
        id: 146, 
        nameKz: "Сүткен", nameEn: "Euphorbia", 
        descKz: "Сабағын үзгенде ақ сүт шығатын, улылау өсімдік.",
        descEn: "A plant that leaks milky sap when broken, slightly toxic.",
        waterLimit: 3, sunNeed: true, height: "30-70 см",
        regionKz: "Далалық алқаптар", regionEn: "Steppe fields"
    },
    { 
        id: 147, 
        nameKz: "Қойбүлдірген", nameEn: "Stone Bramble", 
        descKz: "Таулы орманда өсетін, қызыл жидекті өсімдік.",
        descEn: "A plant with red berries growing in mountain forests.",
        waterLimit: 4, sunNeed: false, height: "15-30 см",
        regionKz: "Шығыс, Оңтүстік таулар", regionEn: "East, South mountains"
    },
    { 
        id: 148, 
        nameKz: "Егеушөп", nameEn: "Horsetail", 
        descKz: "Бунақ-бунақ сабағы бар, ежелгі өсімдіктердің туысы.",
        descEn: "An ancient plant relative with segmented stems.",
        waterLimit: 5, sunNeed: false, height: "20-60 см",
        regionKz: "Ылғалды жағалаулар", regionEn: "Wet riverbanks"
    },
    { 
        id: 149, 
        nameKz: "Тауқалақай", nameEn: "Dead-nettle", 
        descKz: "Қалақайға ұқсайтын, бірақ шақпайтын әдемі гүлді өсімдік.",
        descEn: "A plant that looks like a nettle but doesn't sting, with pretty flowers.",
        waterLimit: 4, sunNeed: false, height: "20-50 см",
        regionKz: "Тау баурайлары", regionEn: "Mountain foothills"
    },
    { 
        id: 150, 
        nameKz: "Жабайы жүзім", nameEn: "Wild Grape", 
        descKz: "Ағаштарға өрмелеп өсетін, сәндік лиана.",
        descEn: "An ornamental climbing vine that grows on trees.",
        waterLimit: 4, sunNeed: true, height: "5-15 м (өрмелейді)",
        regionKz: "Оңтүстік ормандар", regionEn: "Southern forests"
    },
        // --- ЭКЗОТИКАЛЫҚ ЖӘНЕ ТРОПИКАЛЫҚ ӨСІМДІКТЕР (151-170) ---
    { 
        id: 151, 
        nameKz: "Банан ағашы", nameEn: "Banana Tree", 
        descKz: "Шын мәнінде бұл ағаш емес, әлемдегі ең биік шөптесін өсімдік.",
        descEn: "Actually not a tree, but the world's tallest herbaceous plant.",
        waterLimit: 6, sunNeed: true, height: "3-9 м",
        regionKz: "Тропикалық аймақтар", regionEn: "Tropical regions"
    },
    { 
        id: 152, 
        nameKz: "Ананас", nameEn: "Pineapple", 
        descKz: "Жерде өсетін, тікенді жапырақтары бар тропикалық жеміс.",
        descEn: "A tropical fruit that grows on the ground with spiky leaves.",
        waterLimit: 3, sunNeed: true, height: "1-1.5 м",
        regionKz: "Оңтүстік Америка", regionEn: "South America"
    },
    { 
        id: 153, 
        nameKz: "Кокос палмасы", nameEn: "Coconut Palm", 
        descKz: "Мұхит жағалауында өсетін, жаңғағы өте пайдалы биік палма.",
        descEn: "A tall palm growing near oceans with highly nutritious nuts.",
        waterLimit: 5, sunNeed: true, height: "20-30 м",
        regionKz: "Мұхит жағалаулары", regionEn: "Ocean coasts"
    },
    { 
        id: 154, 
        nameKz: "Манго", nameEn: "Mango", 
        descKz: "Тропиктік жемістердің патшасы деп аталатын тәтті ағаш.",
        descEn: "Known as the king of tropical fruits, a sweet and juicy fruit tree.",
        waterLimit: 4, sunNeed: true, height: "10-35 м",
        regionKz: "Үндістан, Тайланд", regionEn: "India, Thailand"
    },
    { 
        id: 155, 
        nameKz: "Авокадо", nameEn: "Avocado", 
        descKz: "Құрамы пайдалы майларға бай, 'аллигатор алмурты'.",
        descEn: "Known as 'alligator pear', rich in healthy fats.",
        waterLimit: 5, sunNeed: true, height: "10-20 м",
        regionKz: "Мексика", regionEn: "Mexico"
    },
    { 
        id: 156, 
        nameKz: "Кофе ағашы", nameEn: "Coffee Tree", 
        descKz: "Дәндерінен бүкіл әлем сүйіп ішетін сусын жасалатын бұта.",
        descEn: "A shrub whose beans are used to make the world's favorite drink.",
        waterLimit: 4, sunNeed: false, height: "2-5 м",
        regionKz: "Эфиопия, Бразилия", regionEn: "Ethiopia, Brazil"
    },
    { 
        id: 157, 
        nameKz: "Шай бұтасы", nameEn: "Tea Bush", 
        descKz: "Жапырақтарынан шай демделетін мәңгі жасыл өсімдік.",
        descEn: "An evergreen plant whose leaves are brewed into tea.",
        waterLimit: 5, sunNeed: false, height: "1-2 м",
        regionKz: "Қытай, Цейлон", regionEn: "China, Ceylon"
    },
    { 
        id: 158, 
        nameKz: "Какао ағашы", nameEn: "Cocoa Tree", 
        descKz: "Шоколадтың негізгі шикізаты алынатын ағаш.",
        descEn: "The tree that provides the essential raw material for chocolate.",
        waterLimit: 5, sunNeed: false, height: "4-8 м",
        regionKz: "Амазонка ормандары", regionEn: "Amazon rainforests"
    },
    { 
        id: 159, 
        nameKz: "Баобаб", nameEn: "Baobab", 
        descKz: "Діңі өте жуан, мыңдаған жыл өмір сүретін Африка алыбы.",
        descEn: "An African giant with a massive trunk that lives for thousands of years.",
        waterLimit: 2, sunNeed: true, height: "5-25 м",
        regionKz: "Африка саваннасы", regionEn: "African savanna"
    },
    { 
        id: 160, 
        nameKz: "Секвойя", nameEn: "Sequoia", 
        descKz: "Әлемдегі ең биік және ең үлкен ағаш түрі.",
        descEn: "The tallest and largest tree species in the world.",
        waterLimit: 4, sunNeed: true, height: "80-115 м",
        regionKz: "Солтүстік Америка", regionEn: "North America"
    },

    // --- ҚАЗАҚСТАННЫҢ ЕРЕКШЕ ЭНДЕМИКТЕРІ (171-185) ---
    { 
        id: 161, 
        nameKz: "Түркістан мақтасы", nameEn: "Turkestan Cotton", 
        descKz: "Оңтүстік өңірдің ауыл шаруашылығындағы маңызды сорты.",
        descEn: "An important agricultural variety in the southern region.",
        waterLimit: 5, sunNeed: true, height: "1-1.2 м",
        regionKz: "Мақтаарал", regionEn: "Maktaaral"
    },
    { 
        id: 162, 
        nameKz: "Қаратау мақсыры", nameEn: "Karatau Safflower", 
        descKz: "Қаратау тауларында ғана кездесетін сирек өсімдік.",
        descEn: "A rare plant found only in the Karatau mountains.",
        waterLimit: 2, sunNeed: true, height: "40-70 см",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 163, 
        nameKz: "Батпақ қырықбуыны", nameEn: "Marsh Horsetail", 
        descKz: "Сулы жерлерде өсетін, емдік қасиеті бар көне өсімдік.",
        descEn: "An ancient plant with medicinal properties found in wet areas.",
        waterLimit: 6, sunNeed: false, height: "20-50 см",
        regionKz: "Шығыс батпақтары", regionEn: "Eastern marshes"
    },
    { 
        id: 164, 
        nameKz: "Қызыл жидек", nameEn: "Redberry", 
        descKz: "Орман ішінде өсетін, қышқылтым дәмді пайдалы жидек.",
        descEn: "A healthy, tart berry that grows deep in the forest.",
        waterLimit: 4, sunNeed: false, height: "20-40 см",
        regionKz: "Алтай ормандары", regionEn: "Altai forests"
    },
    { 
        id: 165, 
        nameKz: "Тау сарымсағы", nameEn: "Wild Garlic", 
        descKz: "Көктемде алғашқы болып шығатын, тағамға пайдалы шөп.",
        descEn: "One of the first greens to emerge in spring, very nutritious.",
        waterLimit: 3, sunNeed: false, height: "20-30 см",
        regionKz: "Іле Алатауы", regionEn: "Ile Alatau"
    },

    // --- ДӘНДІ ЖӘНЕ ТЕХНИКАЛЫҚ ДАҚЫЛДАР (176-190) ---
    { 
        id: 166, 
        nameKz: "Жержаңғақ", nameEn: "Peanut", 
        descKz: "Жемісі жер астында пісетін ерекше бұршақ тұқымдас өсімдік.",
        descEn: "A unique legume whose fruit ripens underground.",
        waterLimit: 3, sunNeed: true, height: "30-50 см",
        regionKz: "Оңтүстік алқаптар", regionEn: "Southern fields"
    },
    { 
        id: 167, 
        nameKz: "Зәйтүн ағашы", nameEn: "Olive Tree", 
        descKz: "Ұзақ өмір сүретін, майы өте бағалы Жерорта теңізі ағашы.",
        descEn: "A long-lived Mediterranean tree providing valuable oil.",
        waterLimit: 2, sunNeed: true, height: "5-15 м",
        regionKz: "Жерорта теңізі жағалауы", regionEn: "Mediterranean coast"
    },
    { 
        id: 168, 
        nameKz: "Құрма палмасы", nameEn: "Date Palm", 
        descKz: "Шөлді оазистерде өсетін, жемісі балдай тәтті ағаш.",
        descEn: "A tree of desert oases with honey-sweet fruits.",
        waterLimit: 3, sunNeed: true, height: "15-25 м",
        regionKz: "Араб елдері", regionEn: "Arab countries"
    },
    { 
        id: 169, 
        nameKz: "Інжір", nameEn: "Fig Tree", 
        descKz: "Қасиетті жеміс саналатын, жапырағы ерекше ағаш.",
        descEn: "Considered a sacred fruit, a tree with distinctive leaves.",
        waterLimit: 3, sunNeed: true, height: "3-10 м",
        regionKz: "Кавказ, Орта Азия", regionEn: "Caucasus, Central Asia"
    },
    { 
        id: 170, 
        nameKz: "Анар", nameEn: "Pomegranate", 
        descKz: "Іші толған қызыл маржан дәндері бар бұта немесе ағаш.",
        descEn: "A shrub or tree with fruits filled with red ruby-like seeds.",
        waterLimit: 3, sunNeed: true, height: "2-5 м",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },

    // --- ЖАБАЙЫ ЖӘНЕ ПАЙДАЛЫ ШӨПТЕР (171-200) ---
    { 
        id: 171, 
        nameKz: "Ақбас жусан", nameEn: "White Wormwood", 
        descKz: "Даланың хош иісін шығаратын, мал азығына жарамды шөп.",
        descEn: "A fragrant steppe plant suitable for livestock feed.",
        waterLimit: 2, sunNeed: true, height: "30-50 см",
        regionKz: "Орталық Қазақстан", regionEn: "Central Kazakhstan"
    },
    { 
        id: 172, 
        nameKz: "Бидайық", nameEn: "Wheatgrass", 
        descKz: "Егістіктерде көп кездесетін, тамыры мықты арамшөп.",
        descEn: "A common weed with very strong and persistent roots.",
        waterLimit: 3, sunNeed: true, height: "50-100 см",
        regionKz: "Барлық жерде", regionEn: "Everywhere"
    },
    { 
        id: 173, 
        nameKz: "Шартық", nameEn: "Saltwort", 
        descKz: "Тұзды жерлерде өсетін, етті жапырақты шөл өсімдігі.",
        descEn: "A fleshy-leaved desert plant that grows in saline soils.",
        waterLimit: 1, sunNeed: true, height: "10-40 см",
        regionKz: "Арал маңы", regionEn: "Aral Sea region"
    },
    { 
        id: 174, 
        nameKz: "Қаратөбе жусаны", nameEn: "Black Wormwood", 
        descKz: "Қазақстанның батысында өсетін, құрғақшылыққа өте төзімді.",
        descEn: "Very drought-resistant, grows in western Kazakhstan.",
        waterLimit: 1, sunNeed: true, height: "20-40 см",
        regionKz: "Батыс Қазақстан", regionEn: "West Kazakhstan"
    },
    { 
        id: 175, 
        nameKz: "Күреңот", nameEn: "Fireweed", 
        descKz: "Өрттен кейін бірінші болып өсетін, қызғылт гүлді дәрілік шөп.",
        descEn: "A medicinal herb with pink flowers that is first to grow after fire.",
        waterLimit: 4, sunNeed: true, height: "50-150 см",
        regionKz: "Таулы ормандар", regionEn: "Mountain forests"
    },
    { 
        id: 176, 
        nameKz: "Түйежапырақ", nameEn: "Burdock", 
        descKz: "Тұқымы киімге жабысқақ, тамыры пайдалы өсімдік.",
        descEn: "A plant with sticky seeds and useful medicinal roots.",
        waterLimit: 4, sunNeed: true, height: "60-180 см",
        regionKz: "Солтүстік аймақтар", regionEn: "Northern regions"
    },
    { 
        id: 177, 
        nameKz: "Меңдуана (қара)", nameEn: "Black Henbane", 
        descKz: "Қауіпті улы өсімдік, бірақ медицинада қолданылады.",
        descEn: "A dangerous toxic plant used in controlled medicine.",
        waterLimit: 3, sunNeed: true, height: "30-70 см",
        regionKz: "Жол жиектері", regionEn: "Roadsides"
    },
    { 
        id: 178, 
        nameKz: "Қойбүлдірген", nameEn: "Wild Raspberry", 
        descKz: "Таулы жердегі кішкентай, өте хош иісті жидек.",
        descEn: "A small, highly aromatic berry from mountain regions.",
        waterLimit: 4, sunNeed: false, height: "10-25 см",
        regionKz: "Алтай таулары", regionEn: "Altai mountains"
    },
    { 
        id: 179, 
        nameKz: "Тау сағызы", nameEn: "Chondrilla", 
        descKz: "Құмды және тасты жерлерде өсетін, каучук беретін өсімдік.",
        descEn: "A rubber-bearing plant growing in sandy and stony areas.",
        waterLimit: 1, sunNeed: true, height: "40-90 см",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 180, 
        nameKz: "Кежір", nameEn: "Wild Rye", 
        descKz: "Құмды тоқтату үшін егілетін, тамыры мықты шөп.",
        descEn: "A strong-rooted grass planted to stabilize sands.",
        waterLimit: 1, sunNeed: true, height: "60-120 см",
        regionKz: "Құмды шөлдер", regionEn: "Sandy deserts"
    },
    { 
        id: 181, 
        nameKz: "Бектауата аққаңбағы", nameEn: "Bektauata Gypsophila", 
        descKz: "Бектауата тауларында ғана өсетін өте сирек эндемик.",
        descEn: "A very rare endemic found only in Bektauata mountains.",
        waterLimit: 2, sunNeed: true, height: "20-40 см",
        regionKz: "Балқаш маңы", regionEn: "Balkhash region"
    },
    { 
        id: 182, 
        nameKz: "Жабайы сәбіз", nameEn: "Wild Carrot", 
        descKz: "Мәдени сәбіздің арғы атасы, ақ гүлшоғыры бар өсімдік.",
        descEn: "The ancestor of the domestic carrot, with white umbels.",
        waterLimit: 3, sunNeed: true, height: "30-80 см",
        regionKz: "Шалғындар", regionEn: "Meadows"
    },
    { 
        id: 183, 
        nameKz: "Жабайы кенеп", nameEn: "Wild Hemp", 
        descKz: "Талшықты өсімдік, табиғатта жабайы күйде кездеседі.",
        descEn: "A fiber plant found growing wild in nature.",
        waterLimit: 3, sunNeed: true, height: "1-2 м",
        regionKz: "Шу аңғары", regionEn: "Chu valley"
    },
    { 
        id: 184, 
        nameKz: "Сары қараған", nameEn: "Yellow Acacia", 
        descKz: "Саябақтарда қоршау ретінде егілетін сары гүлді бұта.",
        descEn: "A yellow-flowering shrub often used for hedges in parks.",
        waterLimit: 3, sunNeed: true, height: "2-4 м",
        regionKz: "Қалалық саябақтар", regionEn: "City parks"
    },
    { 
        id: 185, 
        nameKz: "Сұр жусан", nameEn: "Grey Wormwood", 
        descKz: "Қазақ даласының жартысын алып жатқан негізгі шөп.",
        descEn: "The primary grass covering half of the Kazakh steppe.",
        waterLimit: 1, sunNeed: true, height: "20-50 см",
        regionKz: "Бетпақдала", regionEn: "Betpak-Dala"
    },
    { 
        id: 186, 
        nameKz: "Кәдімгі шайқурай", nameEn: "St. John's Wort", 
        descKz: "Көптеген ауруларға қарсы қолданылатын сары гүл.",
        descEn: "A yellow flower used against many illnesses.",
        waterLimit: 3, sunNeed: true, height: "30-70 см",
        regionKz: "Орман шеті", regionEn: "Forest edges"
    },
    { 
        id: 187, 
        nameKz: "Жылантамыр", nameEn: "Snakeroot", 
        descKz: "Тамыры бұратылып өсетін, емдік қасиеті бар шөп.",
        descEn: "A medicinal herb with twisted roots.",
        waterLimit: 4, sunNeed: false, height: "20-50 см",
        regionKz: "Ылғалды шалғындар", regionEn: "Wet meadows"
    },
    { 
        id: 188, 
        nameKz: "Қазжуа", nameEn: "Gagea", 
        descKz: "Көктемде ерте шығатын кішкентай сары гүл.",
        descEn: "A small yellow flower that emerges early in spring.",
        waterLimit: 3, sunNeed: true, height: "10-20 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 189, 
        nameKz: "Қырқұлақ (кәдімгі)", nameEn: "Male Fern", 
        descKz: "Ең көне өсімдіктердің бірі, гүлдемейді, спорамен көбейеді.",
        descEn: "One of the oldest plants, reproduces by spores, never flowers.",
        waterLimit: 6, sunNeed: false, height: "50-100 см",
        regionKz: "Көлеңкелі ормандар", regionEn: "Shady forests"
    },
    { 
        id: 190, 
        nameKz: "Қоға (кәдімгі)", nameEn: "Bulrush", 
        descKz: "Өзен мен көл жиегінде өсетін, сабағы мықты өсімдік.",
        descEn: "A plant with strong stems growing near river and lake edges.",
        waterLimit: 7, sunNeed: true, height: "1.5-2.5 м",
        regionKz: "Жағалаулар", regionEn: "Shorelines"
    },
    { 
        id: 191, 
        nameKz: "Лаванда", nameEn: "Lavender", 
        descKz: "Күлгін түсті, хош иісімен танымал дәрілік өсімдік.",
        descEn: "A medicinal plant famous for its purple color and fragrance.",
        waterLimit: 2, sunNeed: true, height: "30-60 см",
        regionKz: "Оңтүстік бақшалар", regionEn: "Southern gardens"
    },
    { 
        id: 192, 
        nameKz: "Бамбук", nameEn: "Bamboo", 
        descKz: "Әлемдегі ең жылдам өсетін өсімдік.",
        descEn: "The fastest-growing plant in the world.",
        waterLimit: 6, sunNeed: true, height: "1-30 м",
        regionKz: "Тропиктер", regionEn: "Tropics"
    },
    { 
        id: 193, 
        nameKz: "Құлпынай (жабайы)", nameEn: "Wild Strawberry", 
        descKz: "Орман шетінде өсетін ең дәмді жидек.",
        descEn: "The tastiest berry growing at forest edges.",
        waterLimit: 4, sunNeed: false, height: "10-20 см",
        regionKz: "Шығыс Қазақстан", regionEn: "East Kazakhstan"
    },
    { 
        id: 194, 
        nameKz: "Қараған (тау)", nameEn: "Mountain Caragana", 
        descKz: "Таулы жерлердегі тастардың арасында өсетін бұта.",
        descEn: "A shrub that grows among stones in mountainous areas.",
        waterLimit: 2, sunNeed: true, height: "1-2 м",
        regionKz: "Алтай, Тянь-Шань", regionEn: "Altai, Tian Shan"
    },
    { 
        id: 195, 
        nameKz: "Сарыағаш", nameEn: "Barberry (Yellow)", 
        descKz: "Сары гүлдері мен қызыл жидектері бар тікенді бұта.",
        descEn: "A thorny shrub with yellow flowers and red berries.",
        waterLimit: 3, sunNeed: true, height: "1.5-3 м",
        regionKz: "Тау беткейлері", regionEn: "Mountain slopes"
    },
    { 
        id: 196, 
        nameKz: "Қарағаш", nameEn: "Elm Tree", 
        descKz: "Қала көшелерінде жиі кездесетін, көлеңкесі мол ағаш.",
        descEn: "A common city tree that provides ample shade.",
        waterLimit: 3, sunNeed: true, height: "10-25 м",
        regionKz: "Барлық елді мекендер", regionEn: "All settlements"
    },
    { 
        id: 197, 
        nameKz: "Ақ терек", nameEn: "White Poplar", 
        descKz: "Жапырағының асты ақшыл түсті, биік терек түрі.",
        descEn: "A tall poplar variety with silvery undersides on its leaves.",
        waterLimit: 5, sunNeed: true, height: "20-30 м",
        regionKz: "Өзен аңғарлары", regionEn: "River valleys"
    },
    { 
        id: 198, 
        nameKz: "Шетен (кәдімгі)", nameEn: "Rowan", 
        descKz: "Қыста құстарға азық болатын қызыл жидекті ағаш.",
        descEn: "A tree with red berries that feed birds during winter.",
        waterLimit: 4, sunNeed: true, height: "5-12 м",
        regionKz: "Ормандар мен саябақтар", regionEn: "Forests and parks"
    },
    { 
        id: 199, 
        nameKz: "Боз тікен", nameEn: "Thistle", 
        descKz: "Тікенді, бірақ аралар бал жинайтын дала өсімдігі.",
        descEn: "A prickly plant, yet a great honey source for bees.",
        waterLimit: 2, sunNeed: true, height: "40-100 см",
        regionKz: "Далалық жолдар", regionEn: "Steppe roads"
    },
    { 
        id: 200, 
        nameKz: "Дала раушаны", nameEn: "Wild Rose (Rosa acicularis)", 
        descKz: "Хош иісті, қызғылт гүлді жабайы бұта.",
        descEn: "A fragrant wild shrub with pink flowers.",
        waterLimit: 3, sunNeed: true, height: "1-2 м",
        regionKz: "Барлық далалық белдем", regionEn: "Entire steppe zone"
    },
    // --- САҢЫРАУҚҰЛАҚТАР ЖӘНЕ ОРМАН ӨСІМДІКТЕРІ (201-220) ---
    { 
        id: 201, 
        nameKz: "Ақ саңырауқұлақ", nameEn: "Porcini Mushroom", 
        descKz: "Саңырауқұлақтардың ішіндегі ең бағалысы әрі дәмдісі.",
        descEn: "The most valuable and delicious among wild mushrooms.",
        waterLimit: 5, sunNeed: false, height: "10-25 см",
        regionKz: "Қылқанжапырақты ормандар", regionEn: "Coniferous forests"
    },
    { 
        id: 202, 
        nameKz: "Қызыл шыбынжұт", nameEn: "Fly Agaric", 
        descKz: "Әдемі көрінгенімен, өте улы және қауіпті саңырауқұлақ.",
        descEn: "Beautiful but highly toxic and dangerous mushroom.",
        waterLimit: 4, sunNeed: false, height: "8-20 см",
        regionKz: "Аралас ормандар", regionEn: "Mixed forests"
    },
    { 
        id: 203, 
        nameKz: "Түлкіжем", nameEn: "Chanterelle", 
        descKz: "Ашық сары түсті, құрт түспейтін пайдалы саңырауқұлақ.",
        descEn: "Bright yellow edible mushrooms that are rarely infested by pests.",
        waterLimit: 5, sunNeed: false, height: "5-10 см",
        regionKz: "Алтай, Солтүстік ормандары", regionEn: "Altai, North forests"
    },
    { 
        id: 204, 
        nameKz: "Тікенді алмұрт (Кактус)", nameEn: "Prickly Pear", 
        descKz: "Жемісі жеуге жарамды, Маңғыстауда кездесетін кактус түрі.",
        descEn: "A type of cactus with edible fruit found in Mangystau.",
        waterLimit: 1, sunNeed: true, height: "30-100 см",
        regionKz: "Маңғыстау облысы", regionEn: "Mangystau region"
    },
    { 
        id: 205, 
        nameKz: "Қына (бұғы мүгі)", nameEn: "Reindeer Lichen", 
        descKz: "Солтүстік бұғыларының негізгі азығы болатын төзімді өсімдік.",
        descEn: "A resilient lichen that is the primary food for reindeer.",
        waterLimit: 2, sunNeed: false, height: "5-10 см",
        regionKz: "Биік таулы тундра", regionEn: "Alpine tundra"
    },
    { 
        id: 206, 
        nameKz: "Батпақ мүгі (Сфагнум)", nameEn: "Sphagnum Moss", 
        descKz: "Өз салмағынан 20 есе көп суды сіңіре алатын ерекше мүк.",
        descEn: "A unique moss capable of absorbing 20 times its weight in water.",
        waterLimit: 7, sunNeed: false, height: "10-20 см",
        regionKz: "Солтүстік батпақтар", regionEn: "Northern marshes"
    },
    { 
        id: 207, 
        nameKz: "Тау шығыны", nameEn: "Mountain Saxifrage", 
        descKz: "Тастардың жарығында өсетін, өте төзімді тау гүлі.",
        descEn: "A very resilient mountain flower that grows in rock crevices.",
        waterLimit: 2, sunNeed: true, height: "5-15 см",
        regionKz: "Биік тау шыңдары", regionEn: "High mountain peaks"
    },
    { 
        id: 208, 
        nameKz: "Алтай сиырсілекейі", nameEn: "Altai Primrose", 
        descKz: "Көктемде ерте гүлдейтін, емдік қасиеті бар нәзік гүл.",
        descEn: "A delicate early-blooming flower with medicinal properties.",
        waterLimit: 4, sunNeed: false, height: "10-25 см",
        regionKz: "Алтай тау бөктері", regionEn: "Altai foothills"
    },
    { 
        id: 209, 
        nameKz: "Орман жаңғағы (Лещина)", nameEn: "Hazelnut", 
        descKz: "Дәмді жаңғақтар беретін, жапырағы ірі бұта.",
        descEn: "A shrub with large leaves that produces delicious hazelnuts.",
        waterLimit: 3, sunNeed: false, height: "2-5 м",
        regionKz: "Батыс Қазақстан ормандары", regionEn: "West Kazakhstan forests"
    },
    { 
        id: 210, 
        nameKz: "Кәдімгі шетен", nameEn: "Common Rowan", 
        descKz: "Жидектері қыс бойы ағашта сақталып, құстарға азық болады.",
        descEn: "Berries stay on the tree all winter, feeding the birds.",
        waterLimit: 4, sunNeed: true, height: "5-10 м",
        regionKz: "Солтүстік және Шығыс", regionEn: "North and East"
    },

    // --- СУ ЖӘНЕ ЖАҒАЛАУ ӨСІМДІКТЕРІ (211-230) ---
    { 
        id: 211, 
        nameKz: "Теңіз балдыры (Ламинария)", nameEn: "Kelp", 
        descKz: "Йодқа бай, теңіз астындағы 'ормандарды' құрайтын балдыр.",
        descEn: "Iodine-rich algae that forms underwater 'forests'.",
        waterLimit: 7, sunNeed: false, height: "1-20 м",
        regionKz: "Каспий теңізі", regionEn: "Caspian Sea"
    },
    { 
        id: 212, 
        nameKz: "Су қырықбуыны", nameEn: "Water Horsetail", 
        descKz: "Таяз суларда өсетін, буынды сабақты көне өсімдік.",
        descEn: "An ancient plant with jointed stems growing in shallow waters.",
        waterLimit: 7, sunNeed: true, height: "30-100 см",
        regionKz: "Көл жағалаулары", regionEn: "Lake shores"
    },
    { 
        id: 213, 
        nameKz: "Ақ тұңғиық", nameEn: "White Water Lily", 
        descKz: "Су бетіндегі ең әдемі гүлдердің бірі, түнде жабылады.",
        descEn: "One of the most beautiful water flowers, it closes at night.",
        waterLimit: 7, sunNeed: true, height: "Су бетінде",
        regionKz: "Тұщы көлдер", regionEn: "Freshwater lakes"
    },
    { 
        id: 214, 
        nameKz: "Жапон камелиясы", nameEn: "Japanese Camellia", 
        descKz: "Қыста гүлдейтін, мәңгі жасыл сәндік бұта.",
        descEn: "An evergreen ornamental shrub that blooms in winter.",
        waterLimit: 4, sunNeed: false, height: "1-3 м",
        regionKz: "Оранжереялар", regionEn: "Greenhouses"
    },
    { 
        id: 115, 
        nameKz: "Сакура", nameEn: "Cherry Blossom", 
        descKz: "Жапонияның символы, көктемде қызғылт гүлге оранатын ағаш.",
        descEn: "Symbol of Japan, a tree covered in pink blossoms in spring.",
        waterLimit: 4, sunNeed: true, height: "3-8 м",
        regionKz: "Саябақтар", regionEn: "Parks"
    },
    { 
        id: 216, 
        nameKz: "Эвкалипт", nameEn: "Eucalyptus", 
        descKz: "Әлемдегі ең жылдам өсетін және суды көп сіңіретін ағаш.",
        descEn: "The fastest-growing tree that absorbs vast amounts of water.",
        waterLimit: 5, sunNeed: true, height: "30-90 м",
        regionKz: "Австралия/Жылыжай", regionEn: "Australia/Greenhouse"
    },
    { 
        id: 217, 
        nameKz: "Ваниль орхидеясы", nameEn: "Vanilla Orchid", 
        descKz: "Хош иісті ваниль алынатын жалғыз орхидея түрі.",
        descEn: "The only orchid species that produces aromatic vanilla.",
        waterLimit: 5, sunNeed: false, height: "10-15 м (лиана)",
        regionKz: "Тропикалық ормандар", regionEn: "Tropical rainforests"
    },
    { 
        id: 218, 
        nameKz: "Дракон ағашы", nameEn: "Dragon Tree", 
        descKz: "Шырыны қызыл түсті, ерекше пішінді көне ағаш.",
        descEn: "An ancient tree with red sap and a unique umbrella shape.",
        waterLimit: 2, sunNeed: true, height: "5-10 м",
        regionKz: "Канар аралдары", regionEn: "Canary Islands"
    },
    { 
        id: 219, 
        nameKz: "Айдаһар жемісі (Питахайя)", nameEn: "Dragon Fruit", 
        descKz: "Кактус тұқымдасына жататын, экзотикалық тәтті жеміс.",
        descEn: "An exotic sweet fruit that belongs to the cactus family.",
        waterLimit: 2, sunNeed: true, height: "1-3 м",
        regionKz: "Оңтүстік-Шығыс Азия", regionEn: "Southeast Asia"
    },
    { 
        id: 220, 
        nameKz: "Кешью жаңғағы", nameEn: "Cashew", 
        descKz: "Жемістің сыртында өсетін ерекше жаңғақ түрі.",
        descEn: "A unique type of nut that grows on the outside of its fruit.",
        waterLimit: 3, sunNeed: true, height: "5-12 м",
        regionKz: "Бразилия, Вьетнам", regionEn: "Brazil, Vietnam"
    },

    // --- ПАЙДАЛЫ ЖӘНЕ СӘНДІК ӨСІМДІКТЕР (221-250) ---
    { 
        id: 221, 
        nameKz: "Жұпаргүл (Сирень)", nameEn: "Lilac", 
        descKz: "Мамыр айында хош иісті шоқ гүлдерін ашатын бұта.",
        descEn: "A shrub that opens fragrant flower clusters in May.",
        waterLimit: 3, sunNeed: true, height: "2-5 м",
        regionKz: "Қалалық бақтар", regionEn: "City gardens"
    },
    { 
        id: 222, 
        nameKz: "Ақ акация", nameEn: "Black Locust", 
        descKz: "Гүлдерінен бал аралары өте дәмді бал жинайтын ағаш.",
        descEn: "A tree from whose flowers bees collect very tasty honey.",
        waterLimit: 2, sunNeed: true, height: "10-20 м",
        regionKz: "Оңтүстік көшелері", regionEn: "Southern streets"
    },
    { 
        id: 223, 
        nameKz: "Жасмин", nameEn: "Jasmine", 
        descKz: "Түнде хош иісі күшейетін, ақ гүлді әсем бұта.",
        descEn: "A beautiful white-flowered shrub with a scent that intensifies at night.",
        waterLimit: 4, sunNeed: false, height: "1-3 м",
        regionKz: "Бақшалар", regionEn: "Gardens"
    },
    { 
        id: 224, 
        nameKz: "Гладиолус", nameEn: "Gladiolus", 
        descKz: "Семсер тәрізді тік жапырақтары бар, салтанатты бақша гүлі.",
        descEn: "A majestic garden flower with sword-shaped leaves.",
        waterLimit: 4, sunNeed: true, height: "50-120 см",
        regionKz: "Гүлзарлар", regionEn: "Flowerbeds"
    },
    { 
        id: 225, 
        nameKz: "Георгин", nameEn: "Dahlia", 
        descKz: "Күзде гүлдейтін, формасы мен түсі сан алуан ірі гүл.",
        descEn: "Large flowers of various shapes and colors that bloom in autumn.",
        waterLimit: 4, sunNeed: true, height: "30-150 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 226, 
        nameKz: "Күнбағыс (сәндік)", nameEn: "Ornamental Sunflower", 
        descKz: "Бақшаны безендіруге арналған, кішігірім ашық сары гүл.",
        descEn: "A smaller bright yellow flower used for garden decoration.",
        waterLimit: 3, sunNeed: true, height: "40-100 см",
        regionKz: "Саябақтар", regionEn: "Parks"
    },
    { 
        id: 227, 
        nameKz: "Магнолия", nameEn: "Magnolia", 
        descKz: "Жапырақтары шықпай тұрып, үлкен гүл ашатын ежелгі ағаш.",
        descEn: "An ancient tree that produces large flowers before its leaves appear.",
        waterLimit: 4, sunNeed: true, height: "5-20 м",
        regionKz: "Жылы өңірлер", regionEn: "Warm regions"
    },
    { 
        id: 228, 
        nameKz: "Киви (Актинидия)", nameEn: "Kiwi", 
        descKz: "Шырмалып өсетін, дәруменге бай түкті жеміс беретін лиана.",
        descEn: "A climbing vine that produces hairy, vitamin-rich fruits.",
        waterLimit: 5, sunNeed: true, height: "3-7 м",
        regionKz: "Жылыжайлар", regionEn: "Greenhouses"
    },
    { 
        id: 229, 
        nameKz: "Зәфәр (Шафран)", nameEn: "Saffron", 
        descKz: "Әлемдегі ең қымбат дәмдеуіш алынатын кішкентай гүл.",
        descEn: "A small flower from which the world's most expensive spice is obtained.",
        waterLimit: 3, sunNeed: true, height: "10-20 см",
        regionKz: "Оңтүстік өңірлер", regionEn: "Southern regions"
    },
    { 
        id: 230, 
        nameKz: "Күреңот (Иван-чай)", nameEn: "Fireweed", 
        descKz: "Орман өртенген жерде бірінші өсетін, балды өсімдік.",
        descEn: "A honey plant that is the first to grow in burnt forest areas.",
        waterLimit: 3, sunNeed: true, height: "50-150 см",
        regionKz: "Шығыс Қазақстан", regionEn: "East Kazakhstan"
    },
    { 
        id: 231, 
        nameKz: "Татти бұрыш", nameEn: "Bell Pepper", 
        descKz: "Түрлі-түсті, шырынды және дәруменге бай көкөніс.",
        descEn: "Colorful, juicy, and vitamin-rich vegetable.",
        waterLimit: 5, sunNeed: true, height: "30-80 см",
        regionKz: "Оңтүстік егістіктер", regionEn: "Southern fields"
    },
    { 
        id: 232, 
        nameKz: "Ащы бұрыш", nameEn: "Chili Pepper", 
        descKz: "Құрамында капсаицин бар, ащы дәм беретін өсімдік.",
        descEn: "A plant that provides a spicy taste due to capsaicin content.",
        waterLimit: 4, sunNeed: true, height: "30-60 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 233, 
        nameKz: "Баялды (Баклажан)", nameEn: "Eggplant", 
        descKz: "Күлгін түсті, жылуды жақсы көретін бақша дақылы.",
        descEn: "A purple, heat-loving garden crop.",
        waterLimit: 5, sunNeed: true, height: "40-90 см",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 234, 
        nameKz: "Қабақ (Тыква)", nameEn: "Pumpkin", 
        descKz: "Күзде пісетін, салмағы өте ауыр болатын ірі жеміс.",
        descEn: "A large fruit that ripens in autumn and can be very heavy.",
        waterLimit: 4, sunNeed: true, height: "Жермен жайылады",
        regionKz: "Батыс және Оңтүстік", regionEn: "West and South"
    },
    { 
        id: 235, 
        nameKz: "Асқабақ (Кабачок)", nameEn: "Zucchini", 
        descKz: "Тез өсетін, диеталық тағамдарға арналған көкөніс.",
        descEn: "A fast-growing vegetable used in dietary meals.",
        waterLimit: 4, sunNeed: true, height: "30-50 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 236, 
        nameKz: "Жасыл бұршақ", nameEn: "Green Peas", 
        descKz: "Ақуызға бай, шырмалып өсетін пайдалы дақыл.",
        descEn: "A protein-rich climbing crop.",
        waterLimit: 4, sunNeed: true, height: "50-150 см",
        regionKz: "Солтүстік және Шығыс", regionEn: "North and East"
    },
    { 
        id: 237, 
        nameKz: "Үрмебұршақ (Фасоль)", nameEn: "Bean", 
        descKz: "Топырақты азотпен байытатын, пайдалы бұршақ түрі.",
        descEn: "A type of bean that enriches the soil with nitrogen.",
        waterLimit: 4, sunNeed: true, height: "30-200 см",
        regionKz: "Оңтүстік аймақтар", regionEn: "Southern regions"
    },
    { 
        id: 238, 
        nameKz: "Жантақ балы", nameEn: "Camel Thorn Flower", 
        descKz: "Шөлде өсетін жантақтың гүлі, аралар үшін таптырмас азық.",
        descEn: "The flower of the camel thorn, an excellent nectar source in deserts.",
        waterLimit: 1, sunNeed: true, height: "40-100 см",
        regionKz: "Қызылорда, Маңғыстау", regionEn: "Kyzylorda, Mangystau"
    },
    { 
        id: 239, 
        nameKz: "Көкпек", nameEn: "Saltbush", 
        descKz: "Тұзды топыраққа ең төзімді шөл өсімдігінің бірі.",
        descEn: "One of the most salt-tolerant desert plants.",
        waterLimit: 1, sunNeed: true, height: "30-80 см",
        regionKz: "Арал маңы", regionEn: "Aral region"
    },
    { 
        id: 240, 
        nameKz: "Сарсазан", nameEn: "Halocnemum", 
        descKz: "Тұзды сор жерлерде өсетін, етті сабақты өсімдік.",
        descEn: "A fleshy-stemmed plant that grows in salt marshes.",
        waterLimit: 1, sunNeed: true, height: "20-50 см",
        regionKz: "Каспий маңы", regionEn: "Caspian region"
    },
    { 
        id: 241, 
        nameKz: "Қырыққабат (Брокколи)", nameEn: "Broccoli", 
        descKz: "Ең пайдалы көкөністердің бірі саналатын қырыққабат түрі.",
        descEn: "A type of cabbage considered one of the healthiest vegetables.",
        waterLimit: 5, sunNeed: true, height: "40-60 см",
        regionKz: "Орталық Қазақстан", regionEn: "Central Kazakhstan"
    },
    { 
        id: 242, 
        nameKz: "Гүлді қырыққабат", nameEn: "Cauliflower", 
        descKz: "Тығыз орналасқан ақ түсті гүлшоғыры желінетін дақыл.",
        descEn: "A crop where the dense white inflorescence is eaten.",
        waterLimit: 5, sunNeed: false, height: "30-50 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 243, 
        nameKz: "Ревень (Рауғаш)", nameEn: "Rhubarb", 
        descKz: "Сабағынан тосап пен компот жасалатын қышқылтым өсімдік.",
        descEn: "A tart plant whose stalks are used for jams and compotes.",
        waterLimit: 4, sunNeed: false, height: "50-100 см",
        regionKz: "Таулы аймақтар", regionEn: "Mountainous regions"
    },
    { 
        id: 244, 
        nameKz: "Қымыздық (Щавель)", nameEn: "Sorrel", 
        descKz: "Жапырақтары қышқыл, ерте көктемгі дәрумен көзі.",
        descEn: "A plant with sour leaves, a source of early spring vitamins.",
        waterLimit: 4, sunNeed: false, height: "20-40 см",
        regionKz: "Ылғалды шалғындар", regionEn: "Wet meadows"
    },
    { 
        id: 245, 
        nameKz: "Ақжелкен (Петрушка)", nameEn: "Parsley", 
        descKz: "Асқа дәм беретін ең танымал жасыл шөп.",
        descEn: "The most popular green herb used for seasoning.",
        waterLimit: 4, sunNeed: true, height: "20-40 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 246, 
        nameKz: "Аскөк (Укроп)", nameEn: "Dill", 
        descKz: "Хош иісті, кез келген бақшада өсетін пайдалы шөп.",
        descEn: "An aromatic herb that grows in almost any garden.",
        waterLimit: 3, sunNeed: true, height: "40-100 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 247, 
        nameKz: "Кинза (Кориандр)", nameEn: "Cilantro", 
        descKz: "Ерекше иісі бар, шығыс асханасында көп қолданылатын шөп.",
        descEn: "An herb with a distinct smell, widely used in Eastern cuisine.",
        waterLimit: 4, sunNeed: true, height: "30-60 см",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 248, 
        nameKz: "Райхан (Базилик)", nameEn: "Basil", 
        descKz: "Күлгін немесе жасыл жапырақты, өте хош иісті дәмдеуіш.",
        descEn: "A very aromatic spice with purple or green leaves.",
        waterLimit: 4, sunNeed: true, height: "20-50 см",
        regionKz: "Жылы бақшалар", regionEn: "Warm gardens"
    },
    { 
        id: 249, 
        nameKz: "Қыша (Горчица)", nameEn: "Mustard", 
        descKz: "Дәнінен ащы дәмдеуіш және май алынатын өсімдік.",
        descEn: "A plant from whose seeds a spicy condiment and oil are made.",
        waterLimit: 3, sunNeed: true, height: "50-100 см",
        regionKz: "Солтүстік алқаптар", regionEn: "Northern fields"
    },
    { 
        id: 250, 
        nameKz: "Сұлыбас", nameEn: "Fescue", 
        descKz: "Далалық аймақтардағы мал азығының негізгі шөбі.",
        descEn: "A primary forage grass found in steppe regions.",
        waterLimit: 2, sunNeed: true, height: "30-70 см",
        regionKz: "Барлық жайылымдар", regionEn: "All pastures"
    },
    // --- ДҮНИЕЖҮЗІЛІК ЕРЕКШЕ ӨСІМДІКТЕР (251-270) ---
    { 
        id: 251, 
        nameKz: "Виктория амазоника", nameEn: "Victoria Amazonica", 
        descKz: "Әлемдегі ең үлкен су тұңғиығы, жапырағына бала отыра алады.",
        descEn: "The world's largest water lily, its leaves can support a child's weight.",
        waterLimit: 7, sunNeed: true, height: "Жапырағы 3 м",
        regionKz: "Амазонка өзені", regionEn: "Amazon River"
    },
    { 
        id: 252, 
        nameKz: "Раффлезия", nameEn: "Rafflesia", 
        descKz: "Әлемдегі ең үлкен гүл, салмағы 10 келіге дейін жетеді.",
        descEn: "The largest flower in the world, weighing up to 10 kg.",
        waterLimit: 5, sunNeed: false, height: "Диаметрі 1 м",
        regionKz: "Индонезия ормандары", regionEn: "Indonesian rainforests"
    },
    { 
        id: 253, 
        nameKz: "Вельвичия", nameEn: "Welwitschia", 
        descKz: "Намиб шөлінде 2000 жылдан астам өмір сүретін ерекше өсімдік.",
        descEn: "A unique plant in the Namib desert that lives for over 2000 years.",
        waterLimit: 1, sunNeed: true, height: "50-150 см",
        regionKz: "Намиб шөлі", regionEn: "Namib Desert"
    },
    { 
        id: 254, 
        nameKz: "Қанды ағаш", nameEn: "Dragon's Blood Tree", 
        descKz: "Діңінен қызыл шайыр бөлінетін, қолшатыр тәрізді ағаш.",
        descEn: "An umbrella-shaped tree that yields red resin, known as 'dragon blood'.",
        waterLimit: 2, sunNeed: true, height: "4-10 м",
        regionKz: "Сокотра аралы", regionEn: "Socotra Island"
    },
    { 
        id: 255, 
        nameKz: "Мангр ағашы", nameEn: "Mangrove", 
        descKz: "Тұзды теңіз суында өсетін, тамырлары су бетінде тұратын ағаш.",
        descEn: "Trees that grow in saline coastal waters with aerial roots.",
        waterLimit: 7, sunNeed: true, height: "5-15 м",
        regionKz: "Тропикалық жағалаулар", regionEn: "Tropical coasts"
    },
    { 
        id: 256, 
        nameKz: "Бөтелке ағашы", nameEn: "Bottle Tree", 
        descKz: "Діңі бөтелкеге ұқсайтын, ішінде су сақтайтын ағаш.",
        descEn: "A tree with a bottle-shaped trunk used for storing water.",
        waterLimit: 2, sunNeed: true, height: "5-15 м",
        regionKz: "Австралия", regionEn: "Australia"
    },
    { 
        id: 257, 
        nameKz: "Гинкго Билоба", nameEn: "Ginkgo Biloba", 
        descKz: "Динозаврлар дәуірінен бері сақталған 'тірі қазба' ағаш.",
        descEn: "A 'living fossil' tree that has existed since the era of dinosaurs.",
        waterLimit: 4, sunNeed: true, height: "20-35 м",
        regionKz: "Қытай / Саябақтар", regionEn: "China / Parks"
    },
    { 
        id: 258, 
        nameKz: "Сүт ағашы", nameEn: "Cow Tree", 
        descKz: "Шырыны дәмі жағынан кәдімгі сүтке ұқсайтын өсімдік.",
        descEn: "A tree whose sap tastes remarkably like cow's milk.",
        waterLimit: 5, sunNeed: false, height: "10-25 м",
        regionKz: "Оңтүстік Америка", regionEn: "South America"
    },
    { 
        id: 259, 
        nameKz: "Нарцисс", nameEn: "Daffodil", 
        descKz: "Көктемде ерте гүлдейтін, сары немесе ақ түсті әсем гүл.",
        descEn: "A beautiful yellow or white flower that blooms early in spring.",
        waterLimit: 4, sunNeed: true, height: "20-40 см",
        regionKz: "Гүлзарлар", regionEn: "Gardens"
    },
    { 
        id: 260, 
        nameKz: "Лалагүл", nameEn: "Lily", 
        descKz: "Хош иісті, патшалық салтанаттың символы саналатын гүл.",
        descEn: "A fragrant flower often considered a symbol of royalty.",
        waterLimit: 4, sunNeed: false, height: "50-120 см",
        regionKz: "Бүкіл әлем", regionEn: "Worldwide"
    },

    // --- ҚАЗАҚСТАННЫҢ СИРЕК ЖӘНЕ ПАЙДАЛЫ ӨСІМДІКТЕРІ (271-285) ---
    { 
        id: 261, 
        nameKz: "Каспий лотосы", nameEn: "Caspian Lotus", 
        descKz: "Еділ өзенінің атырауында өсетін, өте сирек киелі гүл.",
        descEn: "A very rare sacred flower growing in the Volga delta.",
        waterLimit: 7, sunNeed: true, height: "Су бетінде",
        regionKz: "Каспий маңы", regionEn: "Caspian region"
    },
    { 
        id: 262, 
        nameKz: "Желкен", nameEn: "Wild Iris", 
        descKz: "Далалық және таулы аймақтарда өсетін көкшіл гүл.",
        descEn: "A blueish flower growing in steppe and mountain regions.",
        waterLimit: 3, sunNeed: true, height: "20-50 см",
        regionKz: "Алтай, Іле Алатауы", regionEn: "Altai, Ile Alatau"
    },
    { 
        id: 263, 
        nameKz: "Бектауата тиынтағы", nameEn: "Bektauata Hedysarum", 
        descKz: "Тек Бектауата тауларында ғана кездесетін эндемик.",
        descEn: "An endemic plant found only in the Bektauata mountains.",
        waterLimit: 2, sunNeed: true, height: "10-30 см",
        regionKz: "Орталық Қазақстан", regionEn: "Central Kazakhstan"
    },
    { 
        id: 264, 
        nameKz: "Құмдық мәңгігүл", nameEn: "Everlasting Flower", 
        descKz: "Кептіріп қойса да түсін жоғалтпайтын дәрілік өсімдік.",
        descEn: "A medicinal plant that retains its color even when dried.",
        waterLimit: 2, sunNeed: true, height: "15-40 см",
        regionKz: "Құмды жерлер", regionEn: "Sandy areas"
    },
    { 
        id: 265, 
        nameKz: "Алтын тамыр (Родиола)", nameEn: "Rhodiola Rosea", 
        descKz: "Адамға күш беретін, 'Алтай женьшені' атанған өсімдік.",
        descEn: "Known as 'Altai Ginseng', a plant that provides vitality.",
        waterLimit: 3, sunNeed: false, height: "10-40 см",
        regionKz: "Шығыс Қазақстан таулары", regionEn: "East KZ mountains"
    },

    // --- ТЕХНИКАЛЫҚ ЖӘНЕ БАҚША ДАҚЫЛДАРЫ (276-300) ---
    { 
        id: 266, 
        nameKz: "Бұршақ (Нухат)", nameEn: "Chickpea", 
        descKz: "Құрғақшылыққа төзімді, құнарлы бұршақ дақылы.",
        descEn: "A drought-resistant and highly nutritious legume.",
        waterLimit: 2, sunNeed: true, height: "20-50 см",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 267, 
        nameKz: "Жасымық (Чечевица)", nameEn: "Lentil", 
        descKz: "Темір мен ақуызға бай, көне дәнді дақыл.",
        descEn: "An ancient grain rich in protein and iron.",
        waterLimit: 3, sunNeed: true, height: "20-40 см",
        regionKz: "Солтүстік алқаптар", regionEn: "Northern fields"
    },
    { 
        id: 268, 
        nameKz: "Қыша (Ақ)", nameEn: "White Mustard", 
        descKz: "Топырақты құнарландыратын және май алынатын дақыл.",
        descEn: "A crop used for soil enrichment and oil production.",
        waterLimit: 3, sunNeed: true, height: "40-80 см",
        regionKz: "Егістіктер", regionEn: "Fields"
    },
    { 
        id: 269, 
        nameKz: "Сұлыбас (Шалғындық)", nameEn: "Meadow Fescue", 
        descKz: "Мал жайылымына арналған ең құнарлы шөптердің бірі.",
        descEn: "One of the most nutritious grasses for livestock pasture.",
        waterLimit: 4, sunNeed: true, height: "50-100 см",
        regionKz: "Шалғынды белдем", regionEn: "Meadow zone"
    },
    { 
        id: 270, 
        nameKz: "Рапс", nameEn: "Rapeseed", 
        descKz: "Техникалық май және биоотын өндіруге қолданылатын дақыл.",
        descEn: "A crop used for technical oil and biofuel production.",
        waterLimit: 4, sunNeed: true, height: "60-120 см",
        regionKz: "Солтүстік Қазақстан", regionEn: "North Kazakhstan"
    },
    { 
        id: 271, 
        nameKz: "Шпинат", nameEn: "Spinach", 
        descKz: "Темір мен дәрумендерге бай, пайдалы көкөніс.",
        descEn: "A healthy green vegetable rich in iron and vitamins.",
        waterLimit: 5, sunNeed: false, height: "10-30 см",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 272, 
        nameKz: "Редис", nameEn: "Radish", 
        descKz: "Көктемде ең бірінші пісетін тамыржеміс.",
        descEn: "The first root vegetable to ripen in spring.",
        waterLimit: 5, sunNeed: true, height: "10-20 см",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 273, 
        nameKz: "Салат жапырағы", nameEn: "Lettuce", 
        descKz: "Диеталық тағамдардың негізі, тез өсетін көкөніс.",
        descEn: "The basis of dietary meals, a fast-growing vegetable.",
        waterLimit: 5, sunNeed: false, height: "15-30 см",
        regionKz: "Жылыжайлар", regionEn: "Greenhouses"
    },
    { 
        id: 274, 
        nameKz: "Сельдерей", nameEn: "Celery", 
        descKz: "Хош иісті сабағы мен тамыры тағамға қолданылады.",
        descEn: "Its aromatic stalks and roots are used in cooking.",
        waterLimit: 5, sunNeed: false, height: "30-60 см",
        regionKz: "Оңтүстік бақшалар", regionEn: "Southern gardens"
    },
    { 
        id: 275, 
        nameKz: "Қатпаргүл (Пион)", nameEn: "Peony", 
        descKz: "Үлкен шоқ гүлдері бар, көпжылдық сәндік өсімдік.",
        descEn: "A perennial ornamental plant with large flower heads.",
        waterLimit: 4, sunNeed: true, height: "50-100 см",
        regionKz: "Гүлзарлар", regionEn: "Flowerbeds"
    },
    { 
        id: 276, 
        nameKz: "Хризантема", nameEn: "Chrysanthemum", 
        descKz: "Күзде гүл ашатын, 'алтын гүл' деп аталатын өсімдік.",
        descEn: "Known as the 'golden flower', it blooms in autumn.",
        waterLimit: 4, sunNeed: true, height: "30-80 см",
        regionKz: "Саябақтар", regionEn: "Parks"
    },
    { 
        id: 277, 
        nameKz: "Түймедақ (сәндік)", nameEn: "Daisy", 
        descKz: "Ақ күлтелі, қарапайым әрі сүйкімді бақша гүлі.",
        descEn: "A simple and charming garden flower with white petals.",
        waterLimit: 3, sunNeed: true, height: "20-50 см",
        regionKz: "Бүкіл аймақтар", regionEn: "All regions"
    },
    { 
        id: 278, 
        nameKz: "Астра", nameEn: "Aster", 
        descKz: "Жұлдыз тәрізді гүлдері бар, күзгі бақша сәні.",
        descEn: "A star-shaped flower that decorates gardens in autumn.",
        waterLimit: 4, sunNeed: true, height: "20-60 см",
        regionKz: "Гүл бақшалары", regionEn: "Flower gardens"
    },
    { 
        id: 279, 
        nameKz: "Қалампыр (Гвоздика)", nameEn: "Carnation", 
        descKz: "Нәзік иісті, көпке дейін солмайтын танымал гүл.",
        descEn: "A popular flower known for its delicate scent and longevity.",
        waterLimit: 3, sunNeed: true, height: "30-60 см",
        regionKz: "Бүкіл әлем", regionEn: "Worldwide"
    },
    { 
        id: 280, 
        nameKz: "Шырмауық (Ипомея)", nameEn: "Morning Glory", 
        descKz: "Таңертең гүл ашып, кешке жабылатын шырмалғыш гүл.",
        descEn: "A climbing flower that opens in the morning and closes in the evening.",
        waterLimit: 4, sunNeed: true, height: "2-4 м (лиана)",
        regionKz: "Қоршаулар маңы", regionEn: "Near fences"
    },
    { 
        id: 281, 
        nameKz: "Қызыл ағаш (Махагони)", nameEn: "Mahogany", 
        descKz: "Сүрегі өте қымбат және берік тропикалық ағаш.",
        descEn: "A tropical tree with very expensive and durable wood.",
        waterLimit: 5, sunNeed: true, height: "20-45 м",
        regionKz: "Орталық Америка", regionEn: "Central America"
    },
    { 
        id: 282, 
        nameKz: "Эбен ағашы", nameEn: "Ebony", 
        descKz: "Сүрегі қап-қара түсті, суға батпайтын бағалы ағаш.",
        descEn: "A valuable tree with jet-black wood that is very dense.",
        waterLimit: 4, sunNeed: false, height: "10-20 м",
        regionKz: "Африка, Азия", regionEn: "Africa, Asia"
    },
    { 
        id: 283, 
        nameKz: "Бразилия жаңғағы", nameEn: "Brazil Nut", 
        descKz: "Тек жабайы табиғатта өсетін, өте биік тропикалық ағаш.",
        descEn: "A very tall tropical tree that grows only in the wild.",
        waterLimit: 6, sunNeed: true, height: "30-50 м",
        regionKz: "Амазонка ормандары", regionEn: "Amazon forests"
    },
    { 
        id: 284, 
        nameKz: "Резеңке ағашы (Гевея)", nameEn: "Rubber Tree", 
        descKz: "Шырынынан табиғи каучук алынатын маңызды ағаш.",
        descEn: "An important tree whose sap is used to produce natural rubber.",
        waterLimit: 5, sunNeed: true, height: "20-30 м",
        regionKz: "Оңтүстік-Шығыс Азия", regionEn: "Southeast Asia"
    },
    { 
        id: 285, 
        nameKz: "Хинна ағашы", nameEn: "Cinchona", 
        descKz: "Қабығынан безгек ауруына ем болатын хинин алынады.",
        descEn: "Its bark is the source of quinine, used to treat malaria.",
        waterLimit: 5, sunNeed: false, height: "10-15 м",
        regionKz: "Анд таулары", regionEn: "Andes Mountains"
    },
    { 
        id: 286, 
        nameKz: "Сарғыш өрік (Мандарин)", nameEn: "Mandarin", 
        descKz: "Қыста пісетін, хош иісті цитрус жемісі.",
        descEn: "A fragrant citrus fruit that ripens in winter.",
        waterLimit: 4, sunNeed: true, height: "2-4 м",
        regionKz: "Жылы аймақтар", regionEn: "Warm regions"
    },
    { 
        id: 287, 
        nameKz: "Грейпфрут", nameEn: "Grapefruit", 
        descKz: "Ащылау дәмі бар, дәруменге бай ірі цитрус.",
        descEn: "A large citrus fruit rich in vitamins with a slightly bitter taste.",
        waterLimit: 4, sunNeed: true, height: "5-10 м",
        regionKz: "Субтропиктер", regionEn: "Subtropics"
    },
    { 
        id: 288, 
        nameKz: "Лайм", nameEn: "Lime", 
        descKz: "Лимонға ұқсайтын, бірақ жасыл және өте қышқыл жеміс.",
        descEn: "Similar to a lemon but green and very acidic.",
        waterLimit: 4, sunNeed: true, height: "2-5 м",
        regionKz: "Тропиктер", regionEn: "Tropics"
    },
    { 
        id: 289, 
        nameKz: "Хурма (Құрма)", nameEn: "Persimmon", 
        descKz: "Күзде пісетін, балдай тәтті қызғылт сары жеміс.",
        descEn: "A honey-sweet orange fruit that ripens in autumn.",
        waterLimit: 4, sunNeed: true, height: "5-12 м",
        regionKz: "Орта Азия, Кавказ", regionEn: "Central Asia, Caucasus"
    },
    { 
        id: 290, 
        nameKz: "Тұт ағашы", nameEn: "Mulberry", 
        descKz: "Жапырағымен жібек құрты қоректенетін пайдалы ағаш.",
        descEn: "A tree whose leaves feed silkworms.",
        waterLimit: 3, sunNeed: true, height: "10-15 м",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    },
    { 
        id: 291, 
        nameKz: "Қара қарақат", nameEn: "Blackcurrant", 
        descKz: "С дәруменінің қоймасы саналатын емдік жидек.",
        descEn: "A medicinal berry considered a powerhouse of Vitamin C.",
        waterLimit: 5, sunNeed: false, height: "1-2 м",
        regionKz: "Солтүстік, Шығыс", regionEn: "North, East"
    },
    { 
        id: 292, 
        nameKz: "Қызыл қарақат", nameEn: "Redcurrant", 
        descKz: "Мөлдір қызыл жидектері бар, қышқылтым бұта.",
        descEn: "A shrub with translucent red, slightly tart berries.",
        waterLimit: 4, sunNeed: true, height: "1-1.5 м",
        regionKz: "Бау-бақшалар", regionEn: "Gardens"
    },
    { 
        id: 293, 
        nameKz: "Тікенді қарақат (Крыжовник)", nameEn: "Gooseberry", 
        descKz: "Тікенді сабағы мен ірі жолақты жидектері бар бұта.",
        descEn: "A shrub with thorny stems and large striped berries.",
        waterLimit: 4, sunNeed: true, height: "1-1.2 м",
        regionKz: "Бүкіл Қазақстан", regionEn: "Throughout Kazakhstan"
    },
    { 
        id: 294, 
        nameKz: "Шырғанақ (Мәдени)", nameEn: "Sea Buckthorn", 
        descKz: "Майы өте бағалы, сарғыш жидекке толы тікенді бұта.",
        descEn: "A thorny shrub with orange berries prized for their oil.",
        waterLimit: 4, sunNeed: true, height: "2-4 м",
        regionKz: "Өзен алқаптары", regionEn: "River valleys"
    },
    { 
        id: 295, 
        nameKz: "Долана (Мәдени)", nameEn: "Hawthorn", 
        descKz: "Жүрекке емдік қасиеті бар, ірі жемісті ағаш.",
        descEn: "A tree with large fruits used for heart medicine.",
        waterLimit: 3, sunNeed: true, height: "3-6 м",
        regionKz: "Тау бөктерлері", regionEn: "Mountain foothills"
    },
    { 
        id: 296, 
        nameKz: "Таңқурай (Мәдени)", nameEn: "Raspberry", 
        descKz: "Хош иісті, тәтті және суық тигенге ем жидек.",
        descEn: "A fragrant, sweet berry used as a remedy for colds.",
        waterLimit: 5, sunNeed: false, height: "1-2 м",
        regionKz: "Бақшалар", regionEn: "Gardens"
    },
    { 
        id: 297, 
        nameKz: "Қара бүлдірген", nameEn: "Blackberry", 
        descKz: "Тікенді сабақтары мен қара түсті тәтті жидектері бар бұта.",
        descEn: "A shrub with thorny stems and sweet black berries.",
        waterLimit: 4, sunNeed: false, height: "1-2 м",
        regionKz: "Оңтүстік ормандар", regionEn: "Southern forests"
    },
    { 
        id: 298, 
        nameKz: "Ырғай (Мәдени)", nameEn: "Honeysuckle", 
        descKz: "Ең ерте пісетін, сопақша көк түсті жидек.",
        descEn: "The earliest ripening berry, oval and blue in color.",
        waterLimit: 4, sunNeed: false, height: "1.5-2 м",
        regionKz: "Шығыс Қазақстан", regionEn: "East Kazakhstan"
    },
    { 
        id: 299, 
        nameKz: "Қабыршақ (Орех)", nameEn: "Walnut", 
        descKz: "Мидың жұмысын жақсартатын, өте ұзақ жасайтын ағаш.",
        descEn: "A long-lived tree that produces nuts good for brain function.",
        waterLimit: 3, sunNeed: true, height: "15-25 м",
        regionKz: "Оңтүстік аймақтар", regionEn: "Southern regions"
    },
    { 
        id: 300, 
        nameKz: "Бадам (Миндаль)", nameEn: "Almond", 
        descKz: "Әдемі қызғылт гүл ашатын, дәні пайдалы ағаш.",
        descEn: "A tree with beautiful pink blossoms and nutritious seeds.",
        waterLimit: 2, sunNeed: true, height: "4-8 м",
        regionKz: "Оңтүстік Қазақстан", regionEn: "South Kazakhstan"
    }
];

let currentLang = 'kz';
let selectedPlant = null;
let stats = { health: 100, moisture: 20, growth: 0 };
let bottle = { grams: 500 };
let myGarden = JSON.parse(localStorage.getItem('myGarden')) || [];

function changeLang(lang) {
    currentLang = lang;
    document.getElementById('main-title').innerText = lang === 'kz' ? 'Қазақстан Флорасы' : 'Flora of Kazakhstan';
    document.getElementById('search-input').placeholder = lang === 'kz' ? 'Өсімдік атын жаз...' : 'Search plant name...';
    document.getElementById('source-text').innerText = lang === 'kz' ? 'Дереккөздер: Қазақстанның Қызыл кітабы.' : 'Sources: Red Book of Kazakhstan.';
    
    // Label аудармалары
    document.getElementById('lbl-hp').innerText = lang === 'kz' ? '❤️ Денсаулық' : '❤️ Health';
    document.getElementById('lbl-water').innerText = lang === 'kz' ? '💧 Ылғалдылық' : '💧 Moisture';
    document.getElementById('lbl-grow').innerText = lang === 'kz' ? '🌳 Өсу деңгейі' : '🌳 Growth';

    renderList();
    renderGarden();
    if(selectedPlant) updateUI();
}

function searchPlant() {
    const val = document.getElementById('search-input').value.toLowerCase();
    const filtered = plants.filter(p => p.nameKz.toLowerCase().includes(val) || p.nameEn.toLowerCase().includes(val));
    renderList(filtered);
}

function renderList(data = plants) {
    const grid = document.getElementById('plant-grid');
    grid.innerHTML = "";
    grid.classList.remove('hidden');
    document.getElementById('grow-room').classList.add('hidden');

    data.forEach(p => {
        const card = document.createElement('div');
        card.className = 'plant-card';
        card.innerHTML = `
            <h3>${currentLang === 'kz' ? p.nameKz : p.nameEn}</h3>
            <p style="font-size:13px">📍 ${currentLang === 'kz' ? p.regionKz : p.regionEn}</p>
            <p style="font-size:12px; color:#555">${currentLang === 'kz' ? p.descKz : p.descEn}</p>
            <button class="grow-btn" style="width:100%; padding:10px; background:#2e7d32; color:white; border:none; border-radius:5px; cursor:pointer;" 
                onclick="openGrowRoom(${p.id})">${currentLang === 'kz' ? 'ӨСІРУ' : 'GROW'}</button>
        `;
        grid.appendChild(card);
    });
}

function openGrowRoom(id) {
    selectedPlant = plants.find(p => p.id === id);
    stats = { health: 100, moisture: 20, growth: 0 };
    bottle = { grams: 500 };

    document.getElementById('plant-grid').classList.add('hidden');
    document.getElementById('search-container').classList.add('hidden');
    document.getElementById('my-garden').classList.add('hidden');
    document.getElementById('grow-room').classList.remove('hidden');
    updateUI();
}

function doAction(type) {
    if (stats.health <= 0 || stats.growth >= 100) return;

    if (type === 'water' && bottle.grams > 0) {
        bottle.grams -= 50;
        stats.moisture = Math.min(100, stats.moisture + 20);
        if (stats.moisture > (selectedPlant.waterLimit * 20)) stats.health -= 20;
    }
    if (type === 'sun') {
        stats.moisture = Math.max(0, stats.moisture - 15);
        if (selectedPlant.sunNeed && stats.moisture > 0) stats.growth = Math.min(100, stats.growth + 10);
    }
    
    if (stats.moisture <= 0) stats.health -= 5;
    if (stats.health > 0 && stats.moisture > 0 && stats.moisture <= (selectedPlant.waterLimit * 20)) {
        stats.growth = Math.min(100, stats.growth + 5);
    }

    if (stats.growth >= 100) saveToGarden();
    updateUI();
}

function saveToGarden() {
    const name = currentLang === 'kz' ? selectedPlant.nameKz : selectedPlant.nameEn;
    if (!myGarden.some(i => i.name === name)) {
        myGarden.push({ name: name });
        localStorage.setItem('myGarden', JSON.stringify(myGarden));
        renderGarden();
    }
}

function renderGarden() {
    const list = document.getElementById('garden-list');
    list.innerHTML = "";
    myGarden.forEach(item => { list.innerHTML += `<div class="garden-item">🌳 ${item.name}</div>`; });
    document.getElementById('garden-title').innerText = currentLang === 'kz' ? `Бағым (${myGarden.length})` : `My Garden (${myGarden.length})`;
}

function updateUI() {
    const lang = currentLang === 'kz';
    document.getElementById('current-name').innerText = lang ? selectedPlant.nameKz : selectedPlant.nameEn;
    document.getElementById('health-fill').style.width = stats.health + "%";
    document.getElementById('moisture-fill').style.width = stats.moisture + "%";
    document.getElementById('growth-fill').style.width = stats.growth + "%";
    document.getElementById('water-vol-text').innerText = (bottle.grams / 1000).toFixed(1) + (lang ? " Л" : " L");
    
    document.getElementById('back-btn').innerText = lang ? "← Артқа" : "← Back";
    document.getElementById('water-btn').innerText = lang ? "Су құю" : "Water";
    document.getElementById('sun-btn').innerText = lang ? "Күн көзі" : "Sunlight";
    document.getElementById('refill-btn').innerText = lang ? "🔄 Толтыру" : "🔄 Refill";
    
    if (stats.health <= 0) document.getElementById('plant-emoji').innerText = "🥀";
    else if (stats.growth >= 100) document.getElementById('plant-emoji').innerText = "🌳";
    else document.getElementById('plant-emoji').innerText = "🌱";
}

function closeTutorial() { document.getElementById('tutorial-overlay').classList.add('hidden'); }
function refillBottle() { bottle.grams = 500; updateUI(); }
function closeRoom() { selectedPlant = null; renderList(); document.getElementById('my-garden').classList.remove('hidden'); document.getElementById('search-container').classList.remove('hidden'); }

window.onload = () => { renderList(); renderGarden(); };