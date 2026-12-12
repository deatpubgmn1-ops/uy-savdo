import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROPERTY_IMAGES } from '../data/properties';

const PILLARS = [
  {
    num: '01.',
    title: 'Huquqiy va kadastr shaffofligi',
    body: 'Har bir obyekt bozor katalogiga kiritilishidan avval davlat kadastr reyestri, mulk huquqi va barcha kommunal qarzdorliklardan holi ekanligi bo‘yicha ko‘p bosqichli tekshiruvdan o‘tkaziladi.',
  },
  {
    num: '02.',
    title: 'Me’moriy va texnik ekspertiza',
    body: 'Biz nafaqat kvadrat metrni, balki qurilish sifati, fasad materiallari, muhandislik tarmoqlari va kelajakdagi ekspluatatsiya xarajatlarini ham xolisona baholaymiz.',
  },
  {
    num: '03.',
    title: 'Investitsiya qiymati tahlili',
    body: 'Toshkent va mintaqaviy markazlardagi narx dinamikasi, ijara daromadliligi va infratuzilma rejalariga asoslangan aniq moliyaviy tavsiyalar taqdim etiladi.',
  },
  {
    num: '04.',
    title: 'Shaxsiy bitim hamrohligi',
    body: 'Dastlabki ko‘rikdan boshlab notarial rasmiylashtirish, bank hisob-kitoblari va kalit topshirish jarayonigacha shaxsiy broker va yurist sizga hamroh bo‘ladi.',
  },
];

const TEAM = [
  {
    name: 'Sardorbek Karimov',
    role: 'Boshqaruvchi hamkor va investitsiya direktori',
    note: 'Toshkent va Markaziy Osiyoda 11 yillik tijorat va elita ko‘chmas mulk bitimlari tajribasi.',
  },
  {
    name: 'Dilnoza Rahmonova',
    role: 'Xususiy rezidensiyalar bo‘limi rahbari',
    note: 'Mualliflik loyihasidagi villalar, klub uylari va diplomatik turar-joylar portfeli rahbari.',
  },
  {
    name: 'Javohir Abdullayev',
    role: 'Tijorat mulklari va rivojlantirish eksperti',
    note: 'A-klass biznes markazlari, savdo galereyalari va institutsional investorlar bilan ishlash bo‘yicha mutaxassis.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#FAF9F6]">
      {/* Editorial Intro */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38]">
                ESTATEPRO Haqida
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#161618] text-balance">
                O‘zbekistonda ko‘chmas mulk madaniyatini yangi bosqichga olib chiqamiz
              </h1>
              <p className="text-base leading-relaxed text-[#3F3F46]">
                ESTATEPRO — me’moriy jihatdan puxta, huquqiy kafolatlangan va investitsion qiymatga ega turar-joy hamda tijorat obyektlarini birlashtirgan zamonaviy platforma.
              </p>
              <p className="text-base leading-relaxed text-[#3F3F46]">
                2019-yildan buyon biz xaridorlar, ijarachilar va developerlar o‘rtasida ishonchli ko‘prik vazifasini bajarib, har bir bitimning mutlaqo shaffof va qulay kechishini ta’minlaymiz.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E6E3DC]">
              <div>
                <p className="font-display text-3xl font-semibold text-[#161618] tabular-nums">
                  7+ yil
                </p>
                <p className="text-xs text-[#71717A] mt-1">Bozordagi tajriba</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#161618] tabular-nums">
                  1 400+
                </p>
                <p className="text-xs text-[#71717A] mt-1">Yakunlangan bitimlar</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-[#161618] tabular-nums">
                  98%
                </p>
                <p className="text-xs text-[#71717A] mt-1">Mijozlar tavsiyasi</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[380px] border border-[#E6E3DC] overflow-hidden bg-[#F1EFEA]">
              <img
                src={PROPERTY_IMAGES.commercial}
                alt="ESTATEPRO bosh qarorgohi me’moriy ko‘rinishi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Numbered Standards */}
      <section className="bg-white border-y border-[#E6E3DC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-2">
              Ish standartlari
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] text-balance">
              Nega aynan ESTATEPRO tanlanadi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((item) => (
              <div
                key={item.num}
                className="bg-[#FAF9F6] border border-[#E6E3DC] p-7 space-y-3"
              >
                <span className="font-display text-2xl font-semibold text-[#B8924A]">
                  {item.num}
                </span>
                <h3 className="text-lg font-semibold text-[#161618]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#52525B]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Leadership */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-2">
              Maslahatchilar jamoasi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161618]">
              Tajribali boshqaruv tarkibi
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#161618] hover:text-[#9F7B38]"
          >
            <span>Konsultatsiyaga yozilish</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <div key={member.name} className="bg-white border border-[#E6E3DC] p-7 space-y-3">
              <p className="text-xs font-medium text-[#9F7B38]">{member.role}</p>
              <h3 className="font-display text-2xl font-semibold text-[#161618]">
                {member.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">{member.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
