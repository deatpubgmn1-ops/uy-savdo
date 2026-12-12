import type { Property, PropertyAgent, PropertyCategory, PropertyImage, RenovationType } from '../types/property';

export const PROPERTY_IMAGES = {
  villa: '/src/assets/images/hero_architectural_villa_1797049472546.jpg',
  apartment: '/src/assets/images/prop_penthouse_apartment_1797049472837.jpg',
  house: '/src/assets/images/prop_modern_house_1797049473570.jpg',
  commercial: '/src/assets/images/prop_commercial_building_1797049473543.jpg',
  office: '/src/assets/images/prop_executive_office_1797049473763.jpg',
  development: '/src/assets/images/prop_new_development_1797049474255.jpg',
} as const;

export const CATEGORIES: PropertyCategory[] = [
  'Kvartiralar',
  'Hovli uylar',
  'Hashamatli villalar',
  'Tijorat binolari',
  'Ofislar',
  'Yer uchastkalari',
  'Yangi majmualar',
  'Ijara mulklari',
];

export const CITIES_AND_DISTRICTS: Record<string, { districts: string[]; lat: number; lng: number }> = {
  Toshkent: {
    districts: [
      'Mirzo Ulug‘bek',
      'Yunusobod',
      'Yakkasaroy',
      'Shayxontohur',
      'Mirobod',
      'Chilonzor',
      'Yashnobod',
      'Olmazor',
      'Sergeli',
    ],
    lat: 41.3111,
    lng: 69.2797,
  },
  'Toshkent viloyati': {
    districts: ['Bo‘stonliq (Chorvoq)', 'Qibray', 'Zangiota', 'Toshkent tumani', 'Chimyon'],
    lat: 41.5522,
    lng: 69.9214,
  },
  Samarqand: {
    districts: ['Markaziy tuman', 'Bog‘ishamol', 'Universitet xiyoboni', 'Siyob', 'Qorasuv'],
    lat: 39.6542,
    lng: 66.9597,
  },
  Buxoro: {
    districts: ['Eski shahar', 'Somoniylar bog‘i', 'Markaz', 'Kogon yo‘li'],
    lat: 39.7747,
    lng: 64.4286,
  },
  'Farg‘ona': {
    districts: ['Markaziy xiyobon', 'Qirguli', 'Mustaqillik shoh ko‘chasi', 'Ekoshahar'],
    lat: 40.3842,
    lng: 71.7843,
  },
  Namangan: {
    districts: ['Bobur bog‘i', 'Chorsu', 'Yangi Namangan', 'Afsonalar vodiysi'],
    lat: 41.0011,
    lng: 71.6726,
  },
  Andijon: {
    districts: ['Bobur shoh ko‘chasi', 'Milliy bog‘', 'Eski shahar', 'Yangi Andijon'],
    lat: 40.7821,
    lng: 72.3442,
  },
};

const AGENTS: PropertyAgent[] = [
  {
    name: 'Sardorbek Karimov',
    role: 'Bosh investitsiya maslahatchisi',
    phone: '+998 90 912 45 00',
    email: 's.karimov@estatepro.uz',
    experienceYears: 11,
  },
  {
    name: 'Dilnoza Rahmonova',
    role: 'Hashamatli turar-joylar bo‘yicha direktor',
    phone: '+998 90 984 18 20',
    email: 'd.rahmonova@estatepro.uz',
    experienceYears: 9,
  },
  {
    name: 'Javohir Abdullayev',
    role: 'Tijorat ko‘chmas mulki eksperti',
    phone: '+998 93 510 77 44',
    email: 'j.abdullayev@estatepro.uz',
    experienceYears: 12,
  },
  {
    name: 'Madina Tursunova',
    role: 'Yangi majmualar bo‘limi rahbari',
    phone: '+998 99 842 33 11',
    email: 'm.tursunova@estatepro.uz',
    experienceYears: 7,
  },
  {
    name: 'Otabek Mirzayev',
    role: 'Katta broker',
    phone: '+998 97 701 65 90',
    email: 'o.mirzayev@estatepro.uz',
    experienceYears: 8,
  },
  {
    name: 'Kamola Islomova',
    role: 'Xalqaro mijozlar bo‘yicha maslahatchi',
    phone: '+998 90 321 90 15',
    email: 'k.islomova@estatepro.uz',
    experienceYears: 6,
  },
];

const STREETS_BY_CITY: Record<string, string[]> = {
  Toshkent: [
    'Amir Temur shoh ko‘chasi',
    'Islom Karimov shoh ko‘chasi',
    'Buyuk Ipak Yo‘li ko‘chasi',
    'Shota Rustaveli ko‘chasi',
    'Nukus ko‘chasi',
    'Movarounnahr ko‘chasi',
    'Osiyo ko‘chasi',
    'Bobur ko‘chasi',
    'Tarash Shevchenko ko‘chasi',
    'Mirzo Ulug‘bek shoh ko‘chasi',
    'Bunyodkor shoh ko‘chasi',
    'Afrosiyob ko‘chasi',
    'Fidokor ko‘chasi',
    'Sodiq Azimov ko‘chasi',
    'Shahrisabz ko‘chasi',
    'Mahatma Gandi ko‘chasi',
    'Oqqo‘rg‘on ko‘chasi',
    'Chust ko‘chasi',
  ],
  'Toshkent viloyati': [
    'Chorvoq sohil yo‘li',
    'Chimyon tog‘ shoh ko‘chasi',
    'Oqtosh bog‘ ko‘chasi',
    'Bo‘stonliq massiv yo‘li',
    'Tuzel darvozasi ko‘chasi',
    'Salor bo‘yi ko‘chasi',
  ],
  Samarqand: [
    'Universitet xiyoboni',
    'Mirzo Ulug‘bek ko‘chasi',
    'Bo‘stonsaroy ko‘chasi',
    'Amir Temur ko‘chasi',
    'Alisher Navoiy shoh ko‘chasi',
    'Shohrux ko‘chasi',
  ],
  Buxoro: [
    'Bahauddin Naqshband ko‘chasi',
    'Mustaqillik ko‘chasi',
    'Islom Karimov ko‘chasi',
    'Somoniylar xiyoboni',
  ],
  'Farg‘ona': [
    'Al-Farg‘oniy ko‘chasi',
    'Mustaqillik shoh ko‘chasi',
    'Sayilgoh ko‘chasi',
    'Murabbiylar ko‘chasi',
  ],
  Namangan: [
    'Alisher Navoiy ko‘chasi',
    'Boburshoh ko‘chasi',
    'Islom Karimov shoh ko‘chasi',
    'Uychi ko‘chasi',
  ],
  Andijon: [
    'Bobur shoh ko‘chasi',
    'Amir Temur ko‘chasi',
    'Mashrab ko‘chasi',
    'Cho‘lpon shoh ko‘chasi',
  ],
};

const FOCAL_POSITIONS = [
  'center center',
  'left center',
  'right center',
  'center 30%',
  'center 70%',
  '35% 40%',
  '65% 45%',
  '40% 60%',
  '60% 35%',
];

const FACADE_MATERIALS = [
  'Tabiiy travertin va bronza alyuminiy',
  'Klinker g‘isht va termo-yog‘och',
  'Eron marmari va Low-E energotejamkor oyna',
  'Anodlangan alyuminiy va me’moriy beton',
  'Tabiiy ohaktosh va qora po‘lat romlar',
  'Issiq ohangli keramik granit va shisha',
];

const HEATING_TYPES = [
  'Avtonom ikki konturli isitish va issiq pol',
  'Markazlashgan chiller-fankoyl tizimi',
  'VRF iqlim nazorati va yerosti isitish',
  'Buderus nemis qozonxonasi va radiatorlar',
];

interface BlueprintConfig {
  category: PropertyCategory;
  dealType: 'Sotiladi' | 'Ijaraga';
  primaryKey: keyof typeof PROPERTY_IMAGES;
  secondaryKeys: (keyof typeof PROPERTY_IMAGES)[];
  titles: string[];
  minPrice: number;
  maxPrice: number;
  minArea: number;
  maxArea: number;
  roomsRange: [number, number];
  floorsRange: [number, number];
  renovationPool: RenovationType[];
  amenitiesPool: string[];
  descTemplate: (city: string, district: string, street: string, area: number, rooms: number) => string;
}

const CATEGORY_BLUEPRINTS: BlueprintConfig[] = [
  {
    category: 'Kvartiralar',
    dealType: 'Sotiladi',
    primaryKey: 'apartment',
    secondaryKeys: ['development', 'house', 'villa'],
    titles: [
      'Tashkent City bog‘iga qaragan panoramali penthaus',
      'Mirobod markazidagi mualliflik dizayniga ega kvartira',
      'Yunusobod Rezidensdagi keng 4 xonali xonadon',
      'Shota Rustaveli xiyobonidagi yorug‘ dupleks kvartira',
      'Movarounnahr ko‘chasidagi klub uyi xonadoni',
      'Buyuk Ipak Yo‘lidagi zamonaviy Yevrota’mir kvartira',
      'Samarqand Universitet xiyobonidagi elita kvartira',
      'Afrosiyob metro yaqinidagi biznes-klass xonadon',
      'Oybek mavzesidagi terassali keng kvartira',
      'Bog‘ishamol hududidagi sokin va shinam xonadon',
      'Shahrisabz ko‘chasidagi premium 3 xonali kvartira',
      'Novza metro yonidagi yangi ta’mirlangan kvartira',
      'Oqqo‘rg‘ondagi yashil hovlili klub uyi kvartirasi',
      'Buxoro Somoniylar bog‘i yonidagi keng xonadon',
      'Farg‘ona Ekoshahar majmuasidagi zamonaviy kvartira',
    ],
    minPrice: 980_000_000,
    maxPrice: 7_800_000_000,
    minArea: 68,
    maxArea: 285,
    roomsRange: [2, 6],
    floorsRange: [3, 24],
    renovationPool: ['Mualliflik dizayni', 'Yevrota’mir', 'Oq suvoq'],
    amenitiesPool: [
      'Panoramali Low-E derazalar',
      'Yerosti avtoturargohi',
      '24/7 qo‘riqlash va videokuzatuv',
      'Kone tezkor lifti',
      'Aqlli uy tizimi',
      'Shaxsiy kiyimxonali yotoqxona',
      'Issiq pol tizimi',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city} shahrining nufuzli ${district} tumani, ${street} manzilida joylashgan ${area} m² maydonli ${rooms} xonali zamonaviy xonadon. Tabiiy eman parketi, travertin bezaklari, baland shiftlar va keng quyoshli derazalar makonga o‘zgacha me’moriy salobat bag‘ishlaydi. Barcha kadastr hujjatlari tayyor, infratuzilma rivojlangan.`,
  },
  {
    category: 'Hovli uylar',
    dealType: 'Sotiladi',
    primaryKey: 'house',
    secondaryKeys: ['villa', 'apartment', 'development'],
    titles: [
      'Mirzo Ulug‘bekdagi tabiiy g‘ishtli zamonaviy hovli',
      'Qorasuvdagi bog‘li va favvorali xususiy uy',
      'Yakkasaroy markazidagi sokin ko‘chali keng hovli',
      'Yunusobod 4-mavzedagi ikki qavatli shinam uy',
      'Chust ko‘chasidagi neoklassik uslubdagi xonadon',
      'Qibraydagi mevali bog‘li oilaviy hovli uy',
      'Samarqand Bog‘ishamoldagi toshli ayvonli hovli',
      'Shayxontohurdagi to‘liq ta’mirlangan zamonaviy uy',
      'Zangiotadagi keng hovuzli va yozgi oshxonali uy',
      'Miroboddagi arxitektura loyihasi asosidagi kottedj',
      'Namangan Bobur bog‘i yaqinidagi shinam hovli',
      'Andijon Milliy bog‘i yonidagi ikki qavatli uy',
      'Olmazor tumanidagi keng oilaviy hovli majmuasi',
      'Yashnoboddagi zamonaviy loft uslubidagi xususiy uy',
    ],
    minPrice: 2_100_000_000,
    maxPrice: 11_500_000_000,
    minArea: 190,
    maxArea: 520,
    roomsRange: [5, 9],
    floorsRange: [2, 3],
    renovationPool: ['Mualliflik dizayni', 'Yevrota’mir'],
    amenitiesPool: [
      'Manzarali xususiy hovli',
      'Yozgi oshxona va barbekyu hududi',
      '2 ta avtomobil uchun yopiq garaj',
      'Avtonom isitish qozonxonasi',
      'Zamonaviy xavfsizlik signalizatsiyasi',
      'Sauna va dam olish xonasi',
      'Avtomatik darvoza tizimi',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city}, ${district} hududidagi ${street} ko‘chasida barpo etilgan ${area} m² umumiy maydonli ${rooms} xonali zamonaviy hovli uy. Tabiiy klinker g‘isht, issiq yog‘och elementlari va manzarali bog‘ hovliga tinch va farovon muhit yaratadi. Oilaviy yashash uchun barcha qulayliklar mujassam.`,
  },
  {
    category: 'Hashamatli villalar',
    dealType: 'Sotiladi',
    primaryKey: 'villa',
    secondaryKeys: ['house', 'apartment', 'development'],
    titles: [
      'Chorvoq suv omboriga qaragan infinity-hovuzli villa',
      'Mirzo Ulug‘bekdagi travertin va shishali rezidensiya',
      'Bo‘stonliq tog‘ bag‘ridagi panoramali me’moriy villa',
      'Tashkent Golf Club yonidagi xususiy eksklyuziv villa',
      'Chimyon etagidagi zamonaviy alpiyskiy villa',
      'Yakkasaroydagi yopiq qo‘riqlanadigan klub rezidensiyasi',
      'Qibraydagi 14 sotixli hashamatli mualliflik villasi',
      'Samarqanddagi tarixiy manzarali premium villa',
      'Yunusobod bog‘ hududidagi uch qavatli keng villa',
      'Toshkent tumanidagi xususiy spa va hovuzli villa',
      'Farg‘ona vodiysidagi elit me’moriy qo‘rg‘on',
      'Oqtoshdagi daryo bo‘yi ekovillasi',
      'Miroboddagi elchixonalar hududidagi diplomatik villa',
    ],
    minPrice: 8_500_000_000,
    maxPrice: 38_000_000_000,
    minArea: 420,
    maxArea: 1150,
    roomsRange: [7, 12],
    floorsRange: [2, 3],
    renovationPool: ['Mualliflik dizayni'],
    amenitiesPool: [
      'Isitiladigan infinity basseyn',
      'Xususiy spa, hammom va fitnes zali',
      'Aqlli uy va iqlim boshqaruvi',
      'Xizmat ko‘rsatuvchi xodimlar uchun alohida bino',
      'Keng terassa va panoramali shisha devorlar',
      '4 ta avtomobil uchun yerosti garaji',
      'Landshaft dizaynli kiparis bog‘i',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city} (${district}), ${street} manzilida joylashgan ${area} m² maydonli ${rooms} xonali eksklyuziv me’moriy villa. Tabiiy travertin toshi, qora po‘lat konstruksiyalar va uzluksiz oynali fasad tabiat manzarasini interyer bilan uyg‘unlashtiradi. Shaxsiy basseyn, terassa va yuqori maxfiylik darajasiga ega.`,
  },
  {
    category: 'Tijorat binolari',
    dealType: 'Sotiladi',
    primaryKey: 'commercial',
    secondaryKeys: ['office', 'development', 'apartment'],
    titles: [
      'Amir Temur shoh ko‘chasidagi 6 qavatli biznes markazi',
      'Shota Rustavelidagi birinchi liniya savdo binosi',
      'Nukus ko‘chasidagi alohida turuvchi tijorat majmuasi',
      'Chilonzor markazidagi tayyor ijarachilarga ega bino',
      'Islom Karimov ko‘chasidagi galereya va shou-rum binosi',
      'Samarqand markazidagi zamonaviy butik-mehmonxona binosi',
      'Yashnoboddagi ko‘p tarmoqli klinika va tijorat binosi',
      'Miroboddagi restoran va savdo majmuasi uchun bino',
      'Buxorodagi sayyohlik yo‘nalishidagi tijorat binosi',
      'Yunusobod Mega Planet yonidagi 4 qavatli bino',
      'Sergelidagi avtosalon va servis markazi binosi',
      'Farg‘ona markazidagi bank va savdo ofisi binosi',
      'Shayxontohurdagi premium fitnes va savdo markazi',
    ],
    minPrice: 6_500_000_000,
    maxPrice: 54_000_000_000,
    minArea: 480,
    maxArea: 3600,
    roomsRange: [8, 24],
    floorsRange: [3, 9],
    renovationPool: ['Tayyor biznes', 'Yevrota’mir', 'Oq suvoq'],
    amenitiesPool: [
      'Birinchi yo‘l liniyasi va katta piyodalar oqimi',
      'Shaxsiy transformator podstansiyasi',
      'Yuk va yo‘lovchi liftlari',
      'Keng ochiq va yerosti avtoturargohi',
      'Yong‘in xavfsizligi va ventilyatsiya tizimi',
      'Vitrajli fasad va reklama imkoniyati',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city} shahrining serqatnov ${district} tumani, ${street} birinchi liniyasida joylashgan ${area} m² maydonli ${rooms} xonali zamonaviy tijorat binosi. Anodlangan bronza va energotejamkor shisha fasad investitsion jozibadorlikni ta’minlaydi. Bank, klinika, flagship do‘kon yoki korporativ bosh qarorgoh uchun ideal.`,
  },
  {
    category: 'Ofislar',
    dealType: 'Sotiladi',
    primaryKey: 'office',
    secondaryKeys: ['commercial', 'apartment', 'development'],
    titles: [
      'Tashkent City biznes markazidagi A-klass ijroiya ofisi',
      'Afrosiyob ko‘chasidagi yong‘oq panelli IT-ofis qavati',
      'Miroboddagi akustik oynali muzokara xonalari ofisi',
      'Amir Temurdagi panoramali korporativ bosh qarorgoh',
      'Shayxontohurdagi tayyor mebellangan premium ofis',
      'Yakkasaroy Biznes Parkdagi 320 m² ochiq rejali ofis',
      'Oybek metro yonidagi yuridik va konsalting ofisi',
      'Mirzo Ulug‘bekdagi IT-Park yaqinidagi zamonaviy ofis',
      'Samarqanddagi yangi biznes markazdagi keng ofis bloki',
      'Nukus ko‘chasidagi dizaynerlik studiyasi va ofis',
      'Fidokor ko‘chasidagi alohida kirishli reprezentativ ofis',
      'Namangan markazidagi zamonaviy boshqaruv ofisi',
      'Andijondagi tijorat markazi yuqori qavatidagi ofis',
    ],
    minPrice: 1_850_000_000,
    maxPrice: 16_200_000_000,
    minArea: 110,
    maxArea: 860,
    roomsRange: [3, 14],
    floorsRange: [2, 21],
    renovationPool: ['Mualliflik dizayni', 'Tayyor biznes', 'Yevrota’mir'],
    amenitiesPool: [
      'Akustik izolyatsiyali muzokara xonalari',
      'Yuqori tezlikdagi ikki kanalli optik internet',
      'Resepshn va kutish zonasi',
      'Kirish nazorati (Face ID / karta)',
      'Server xonasi va uzluksiz elektr ta’minoti',
      'Oshxona va qahva burchagi',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city}, ${district} biznes hududi (${street}) da joylashgan ${area} m² maydonli ${rooms} xonali A-klass ofis maydoni. Tabiiy yong‘oq yog‘ochi bezaklari, marmar resepshn peshtaxtasi va akustik oynali kabinetlar kompaniyangiz nufuzini oshiradi. Ishga tushirishga to‘liq tayyor.`,
  },
  {
    category: 'Yer uchastkalari',
    dealType: 'Sotiladi',
    primaryKey: 'house',
    secondaryKeys: ['villa', 'development', 'commercial'],
    titles: [
      'Mirzo Ulug‘bekdagi elit ko‘chada 10 sotixli yer uchastkasi',
      'Chorvoq sohiliga qaragan 15 sotixli manzarali yer',
      'Yakkasaroydagi investitsion loyiha uchun 12 sotix yer',
      'Qibraydagi keng burchakli 8 sotixli turar-joy yeri',
      'Yunusobod bog‘ hududidagi 6 sotixli tayyor uchastka',
      'Bo‘stonliqdagi tog‘ havoli 20 sotixli dam olish yeri',
      'Miroboddagi klub uyi qurish uchun 14 sotixli yer',
      'Samarqand Bog‘ishamoldagi 9 sotixli tekis uchastka',
      'Chilonzor yo‘lidagi tijorat qurilishi uchun 18 sotix yer',
      'Zangiotadagi kommunikatsiyasi ulangan 8 sotix yer',
      'Farg‘ona markaziy hududidagi 7 sotixli yer uchastkasi',
      'Buxoro chekkasidagi ekoturizm va mehmonxona yeri',
      'Yashnoboddagi logistika va ofis qurish uchun 25 sotix yer',
    ],
    minPrice: 1_200_000_000,
    maxPrice: 19_500_000_000,
    minArea: 0,
    maxArea: 0,
    roomsRange: [0, 0],
    floorsRange: [1, 1],
    renovationPool: ['Qora suvoq'],
    amenitiesPool: [
      'Barcha muhandislik kommunikatsiyalari (gaz, suv, elektr)',
      'Asfaltlangan keng kirish yo‘li',
      'Yagona kadastr va qizil chiziqdan xoli hujjat',
      'Qulay burchakli fasad uzunligi',
      'Atrofi to‘liq devor bilan o‘ralgan',
    ],
    descTemplate: (city, district, street, _area, _rooms) =>
      `${city} shahrining istiqbolli ${district} tumani, ${street} manzilida joylashgan kadastrli yer uchastkasi. Qulay joylashuv, keng fasad chizig‘i va barcha markaziy kommunal tarmoqlarga yaqinlik xususiy rezidensiya yoki investitsion loyiha barpo etish uchun mukammal imkoniyat yaratadi.`,
  },
  {
    category: 'Yangi majmualar',
    dealType: 'Sotiladi',
    primaryKey: 'development',
    secondaryKeys: ['apartment', 'villa', 'commercial'],
    titles: [
      'Nurafshon Terrace — terassali yangi turar-joy majmuasi',
      'Botanika Residence — bog‘ ichidagi klub uylari majmuasi',
      'Amir Temur Towers — premium apartamentlar majmuasi',
      'Samarqand Garden — yashil hovlili zamonaviy kvartal',
      'Anhor Quay — daryo bo‘yidagi arxitektura majmuasi',
      'Chorsu Heritage — zamonaviy va milliy uyg‘unlikdagi majmua',
      'Mirzo Residence — kam qavatli elit turar-joy kompleksi',
      'Yunusobod Panorama — biznes-klass ko‘p qavatli majmua',
      'Farg‘ona SkyPark — oilaviy turar-joy va sayilgoh majmuasi',
      'Buxoro Pearl — hovlili zamonaviy apartamentlar',
      'Namangan Heights — yangi avlod aqlli turar-joy majmuasi',
      'Yakkasaroy Parkview — yopiq hovlili klub rezidensiyasi',
      'Bo‘stonliq Chalet Village — tog‘ oldi turar-joy majmuasi',
    ],
    minPrice: 1_150_000_000,
    maxPrice: 6_400_000_000,
    minArea: 58,
    maxArea: 220,
    roomsRange: [2, 5],
    floorsRange: [2, 18],
    renovationPool: ['Oq suvoq', 'Yevrota’mir', 'Mualliflik dizayni'],
    amenitiesPool: [
      'Avtomobilsiz yopiq yashil hovli',
      'Yerosti ikki darajali avtoturargoh',
      'Bolalar maydonchasi va yugurish yo‘laklari',
      'Birinchi qavatda kafe va fitnes klubi',
      'Bo‘lib to‘lash va ipoteka dasturlari',
      '24/7 konsyerj va qo‘riqlash xizmati',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city}, ${district} (${street}) da barpo etilayotgan yangi avlod arxitektura majmuasidagi ${area} m² maydonli ${rooms} xonali xonadon. Terassali ohaktosh fasad, avtomobilsiz obodonlashtirilgan ichki sayilgoh va moslashuvchan to‘lov shartlari bilan taqdim etiladi.`,
  },
  {
    category: 'Ijara mulklari',
    dealType: 'Ijaraga',
    primaryKey: 'apartment',
    secondaryKeys: ['office', 'villa', 'house'],
    titles: [
      'Tashkent Cityda uzoq muddatli ijaraga elita penthaus',
      'Miroboddagi elchixona xodimlari uchun villa ijarasi',
      'Amir Temur shoh ko‘chasidagi tayyor ofis ijarasi',
      'Yakkasaroydagi to‘liq jihozlangan 4 xonali kvartira',
      'Chorvoqdagi dam olish va tadbirlar uchun villa ijarasi',
      'Shayxontohurdagi A-klass biznes markazida ofis ijarasi',
      'Mirzo Ulug‘bekdagi hovuzli zamonaviy uy ijarasi',
      'Oybek metro yonidagi dizaynerlik kvartirasi ijarasi',
      'Nukus ko‘chasidagi shou-rum va do‘kon binosi ijarasi',
      'Yunusoboddagi keng oilaviy xonadon uzoq muddatga',
      'Samarqand markazidagi reprezentativ ofis ijarasi',
      'Buyuk Ipak Yo‘lidagi zamonaviy 3 xonali kvartira ijarasi',
      'Fidokor ko‘chasidagi konsalting kompaniyasi uchun ofis',
      'Bo‘stonliqdagi panoramali shalet uyi ijarasi',
    ],
    minPrice: 14_000_000,
    maxPrice: 175_000_000,
    minArea: 72,
    maxArea: 550,
    roomsRange: [2, 8],
    floorsRange: [1, 16],
    renovationPool: ['Mualliflik dizayni', 'Yevrota’mir', 'Tayyor biznes'],
    amenitiesPool: [
      'To‘liq mebel va maishiy texnika bilan jihozlangan',
      'Shartnoma va yuridik shaxslar uchun hisob-faktura',
      'Yuqori tezlikdagi Wi-Fi va iqlim nazorati',
      'Avtoturargoh joyi ijaraga kiritilgan',
      '24/7 qo‘riqlash va konsyerj',
    ],
    descTemplate: (city, district, street, area, rooms) =>
      `${city}, ${district} tumani (${street}) da uzoq muddatli ijaraga beriladigan ${area} m² maydonli ${rooms} xonali tayyor mulk. Zamonaviy mebel, premium maishiy texnika va qulay transport bog‘lamasi bilan darhol ko‘chib kirish yoki faoliyat boshlash uchun tayyor.`,
  },
];

function seededNumber(seed: number, min: number, max: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const rnd = x - Math.floor(x);
  return Math.floor(min + rnd * (max - min + 1));
}

function roundPrice(raw: number, isRent: boolean): number {
  if (isRent) {
    return Math.round(raw / 500_000) * 500_000;
  }
  return Math.round(raw / 10_000_000) * 10_000_000;
}

function buildGallery(
  primaryKey: keyof typeof PROPERTY_IMAGES,
  secondaryKeys: (keyof typeof PROPERTY_IMAGES)[],
  seed: number,
  category: PropertyCategory
): PropertyImage[] {
  const pos1 = FOCAL_POSITIONS[seed % FOCAL_POSITIONS.length];
  const pos2 = FOCAL_POSITIONS[(seed + 3) % FOCAL_POSITIONS.length];
  const pos3 = FOCAL_POSITIONS[(seed + 5) % FOCAL_POSITIONS.length];

  const captionMap: Record<keyof typeof PROPERTY_IMAGES, string> = {
    villa: 'Me’moriy fasad va hovuz ko‘rinishi',
    apartment: 'Panoramali mehmonxona interyeri',
    house: 'Hovli va asosiy kirish qismi',
    commercial: 'Tijorat binosi bosh fasadi',
    office: 'Ijroiya ofisi va muzokara hududi',
    development: 'Turar-joy majmuasi terassalari',
  };

  if (category === 'Ijara mulklari') {
    const rentalKeys: (keyof typeof PROPERTY_IMAGES)[] = ['apartment', 'office', 'villa', 'house'];
    const chosenPrimary = rentalKeys[seed % rentalKeys.length];
    const altA = rentalKeys[(seed + 1) % rentalKeys.length];
    const altB = rentalKeys[(seed + 2) % rentalKeys.length];
    return [
      { url: PROPERTY_IMAGES[chosenPrimary], caption: captionMap[chosenPrimary], objectPosition: pos1 },
      { url: PROPERTY_IMAGES[altA], caption: captionMap[altA], objectPosition: pos2 },
      { url: PROPERTY_IMAGES[altB], caption: captionMap[altB], objectPosition: pos3 },
    ];
  }

  return [
    { url: PROPERTY_IMAGES[primaryKey], caption: captionMap[primaryKey], objectPosition: pos1 },
    { url: PROPERTY_IMAGES[secondaryKeys[0]], caption: captionMap[secondaryKeys[0]], objectPosition: pos2 },
    { url: PROPERTY_IMAGES[secondaryKeys[1]], caption: captionMap[secondaryKeys[1]], objectPosition: pos3 },
  ];
}

function generateCatalog(): Property[] {
  const cityNames = Object.keys(CITIES_AND_DISTRICTS);
  const catalog: Property[] = [];
  let counter = 1;

  for (const blueprint of CATEGORY_BLUEPRINTS) {
    for (let i = 0; i < blueprint.titles.length; i++) {
      const seed = counter * 17 + i * 7;
      // Weight Tashkent higher (~60%) for realistic Uzbekistan luxury market density
      const city =
        i % 5 === 0 || i % 5 === 1 || i % 5 === 2
          ? 'Toshkent'
          : cityNames[(counter + i) % cityNames.length];
      const cityMeta = CITIES_AND_DISTRICTS[city];
      const district = cityMeta.districts[(seed + i) % cityMeta.districts.length];
      const streets = STREETS_BY_CITY[city] || STREETS_BY_CITY.Toshkent;
      const street = streets[(seed + i * 3) % streets.length];
      const buildingNo = seededNumber(seed + 1, 4, 148);

      const isLand = blueprint.category === 'Yer uchastkalari';
      const isRent = blueprint.dealType === 'Ijaraga';

      const landAreaSotix =
        isLand
          ? seededNumber(seed + 2, 6, 25)
          : blueprint.category === 'Hovli uylar'
          ? seededNumber(seed + 2, 4, 10)
          : blueprint.category === 'Hashamatli villalar'
          ? seededNumber(seed + 2, 10, 28)
          : blueprint.category === 'Tijorat binolari'
          ? seededNumber(seed + 2, 8, 22)
          : undefined;

      const areaSqm = isLand
        ? 0
        : seededNumber(seed + 3, blueprint.minArea, blueprint.maxArea);

      const rawPrice = seededNumber(seed + 4, blueprint.minPrice, blueprint.maxPrice);
      const priceUZS = roundPrice(rawPrice, isRent);

      const rooms = isLand
        ? 0
        : seededNumber(seed + 5, blueprint.roomsRange[0], blueprint.roomsRange[1]);

      const bedrooms =
        blueprint.category === 'Ofislar' || blueprint.category === 'Tijorat binolari' || isLand
          ? 0
          : Math.max(1, rooms - 1);

      const bathrooms = isLand
        ? 0
        : Math.max(1, Math.min(6, Math.ceil(rooms / 2)));

      const totalFloors = isLand
        ? 1
        : blueprint.category === 'Hovli uylar' || blueprint.category === 'Hashamatli villalar'
        ? seededNumber(seed + 6, 2, 3)
        : seededNumber(seed + 6, Math.max(4, blueprint.floorsRange[0]), blueprint.floorsRange[1]);

      const floor = isLand
        ? 1
        : blueprint.category === 'Hovli uylar' || blueprint.category === 'Hashamatli villalar' || blueprint.category === 'Tijorat binolari'
        ? totalFloors
        : seededNumber(seed + 7, 2, totalFloors);

      const yearBuilt = seededNumber(seed + 8, 2021, 2027);
      const renovation = blueprint.renovationPool[seed % blueprint.renovationPool.length];
      const ceilingHeight =
        blueprint.category === 'Tijorat binolari' || blueprint.category === 'Ofislar'
          ? '3.8 m'
          : blueprint.category === 'Hashamatli villalar'
          ? '4.2 m'
          : '3.3 m';

      const latOffset = ((seed % 41) - 20) * 0.0028;
      const lngOffset = (((seed * 3) % 41) - 20) * 0.0034;

      const amenitiesCount = Math.min(blueprint.amenitiesPool.length, 4 + (seed % 3));
      const amenities = blueprint.amenitiesPool.slice(0, amenitiesCount);

      const id = `EP-${1000 + counter}`;
      const title = blueprint.titles[i];

      const specifications = [
        { label: 'Kadastr holati', value: 'To‘liq rasmiylashtirilgan' },
        { label: 'Qurilish yili', value: `${yearBuilt}-yil` },
        { label: 'Ta’mir holati', value: renovation },
        ...(isLand
          ? [
              { label: 'Yer maydoni', value: `${landAreaSotix} sotix (${(landAreaSotix || 8) * 100} m²)` },
              { label: 'Mo‘ljallanishi', value: 'Turar-joy va tijorat qurilishi' },
            ]
          : [
              { label: 'Umumiy maydon', value: `${areaSqm} m²` },
              { label: 'Shift balandligi', value: ceilingHeight },
              { label: 'Fasad materiali', value: FACADE_MATERIALS[seed % FACADE_MATERIALS.length] },
              { label: 'Isitish tizimi', value: HEATING_TYPES[seed % HEATING_TYPES.length] },
            ]),
        { label: 'Avtoturargoh', value: isLand ? 'Hudud ichida' : `${1 + (seed % 4)} ta o‘rin` },
      ];

      const dayOffset = counter % 28;
      const createdAt = `2026-11-${String(28 - dayOffset).padStart(2, '0')}`;

      catalog.push({
        id,
        title,
        category: blueprint.category,
        dealType: blueprint.dealType,
        priceUZS,
        city,
        district,
        address: `${street}, ${buildingNo}-uy`,
        lat: Number((cityMeta.lat + latOffset).toFixed(5)),
        lng: Number((cityMeta.lng + lngOffset).toFixed(5)),
        areaSqm,
        landAreaSotix,
        rooms,
        bedrooms,
        bathrooms,
        floor,
        totalFloors,
        yearBuilt,
        renovation,
        description: blueprint.descTemplate(city, district, street, areaSqm, rooms),
        specifications,
        amenities,
        images: buildGallery(blueprint.primaryKey, blueprint.secondaryKeys, seed, blueprint.category),
        agent: AGENTS[counter % AGENTS.length],
        featured: i === 0 || (counter <= 32 && counter % 6 === 0),
        verified: true,
        createdAt,
      });

      counter++;
    }
  }

  return catalog;
}

export const INITIAL_PROPERTIES: Property[] = generateCatalog();
