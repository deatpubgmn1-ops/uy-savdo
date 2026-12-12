import { ArrowRight, Building2, CheckCircle2, Compass, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyMap } from '../components/PropertyMap';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, CITIES_AND_DISTRICTS, PROPERTY_IMAGES } from '../data/properties';
import type { DealType, PropertyCategory } from '../types/property';

export function HomePage() {
  const { properties } = useMarketplace();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [city, setCity] = useState('Barchasi');
  const [category, setCategory] = useState<PropertyCategory | 'Barchasi'>('Barchasi');
  const [dealType, setDealType] = useState<DealType>('Sotiladi');

  const featuredProperties = useMemo(() => {
    const marquee = properties.filter((p) => p.featured);
    return marquee.slice(0, 6);
  }, [properties]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat] = properties.filter((p) => p.category === cat).length;
    }
    return counts;
  }, [properties]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (city !== 'Barchasi') params.set('city', city);
    if (category !== 'Barchasi') params.set('category', category);
    params.set('deal', dealType);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="bg-[#FAF9F6]">
      {/* 1. Architectural Hero Section */}
      <section className="relative min-h-[640px] lg:min-h-[700px] flex items-end bg-[#161618] overflow-hidden">
        <img
          src={PROPERTY_IMAGES.villa}
          alt="Zamonaviy hashamatli me’moriy villa"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-[#161618]/65 to-[#161618]/30" />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 pt-24 pb-12 sm:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-5 mb-10"
          >
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#D4B475]">
              O‘zbekiston ko‘chmas mulk kolleksiyasi
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] text-white text-balance">
              Nafis me’morchilik va ishonchli mulk tanlovi
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Toshkent, Samarqand, Buxoro va vodiydagi saralangan kvartiralar, hovli uylar, hashamatli villalar hamda tijorat binolarining yagona bozori.
            </p>
          </motion.div>

          {/* Integrated Hero Search Module */}
          <form
            onSubmit={handleHeroSearch}
            className="bg-white/98 backdrop-blur-md border border-[#E6E3DC] p-4 sm:p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-2 mb-4 border-b border-[#E6E3DC] pb-3">
              {(['Sotiladi', 'Ijaraga'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setDealType(type)}
                  className={`px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    dealType === type
                      ? 'bg-[#161618] text-white'
                      : 'text-[#52525B] hover:text-[#161618]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tuman, ko‘cha yoki majmua nomi..."
                  className="w-full h-12 pl-10 pr-4 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] placeholder:text-[#71717A] focus:outline-none focus:border-[#B8924A]"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-label="Shaharni tanlash"
                  className="w-full h-12 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] focus:outline-none focus:border-[#B8924A]"
                >
                  <option value="Barchasi">Barcha shaharlar</option>
                  {Object.keys(CITIES_AND_DISTRICTS).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PropertyCategory | 'Barchasi')}
                  aria-label="Mulk toifasi"
                  className="w-full h-12 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] focus:outline-none focus:border-[#B8924A]"
                >
                  <option value="Barchasi">Barcha turlar</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full h-12 bg-[#B8924A] hover:bg-[#9F7B38] text-white text-sm font-semibold transition-colors whitespace-nowrap px-5"
                >
                  Izlash
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Proof Strip */}
      <section className="bg-white border-b border-[#E6E3DC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] tabular-nums">
              {properties.length}+
            </p>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1">
              Tekshirilgan faol ko‘chmas mulk obyektlari
            </p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] tabular-nums">
              7 hudud
            </p>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1">
              Toshkent, Samarqand, Buxoro va vodiy bo‘ylab
            </p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] tabular-nums">
              100%
            </p>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1">
              Yuridik va kadastr hujjatlari kafolati
            </p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] tabular-nums">
              8 toifa
            </p>
            <p className="text-xs sm:text-sm text-[#52525B] mt-1">
              Turar-joy, tijorat, yer va ijara mulklari
            </p>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E6E3DC] mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-2">
              Saralangan kolleksiya
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] text-balance">
              Haftaning me’moriy takliflari
            </h2>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#161618] hover:text-[#9F7B38] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Barcha {properties.length} ta mulkni ko‘rish</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* 3. Architectural Categories Directory */}
      <section className="bg-white border-y border-[#E6E3DC]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-2">
              Mulk yo‘nalishlari
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] text-balance">
              Maqsadingizga mos toifani tanlang
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat, idx) => (
              <Link
                key={cat}
                to={`/listings?category=${encodeURIComponent(cat)}`}
                className="group bg-[#FAF9F6] border border-[#E6E3DC] p-6 hover:border-[#B8924A] hover:bg-white transition-all duration-150 flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#9F7B38]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#71717A] group-hover:text-[#161618] group-hover:translate-x-0.5 transition-all" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#161618] group-hover:text-[#9F7B38] transition-colors">
                    {cat}
                  </h3>
                  <p className="text-xs text-[#71717A] mt-1 tabular-nums">
                    {categoryCounts[cat]} ta faol taklif
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Map Discovery & Advisory Split */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#161618] text-white p-8 sm:p-10">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#D4B475]">
                <Compass className="w-4 h-4" />
                <span>Xarita bo‘yicha qidiruv</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-balance">
                Hududlar kesimida aniq joylashuv va narxlar tahlili
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                Interaktiv xarita orqali Toshkentning har bir tumani hamda O‘zbekistonning yirik shaharlaridagi mulklarni bir qarashda solishtiring. Har bir belgi ustiga bosib asosiy ko‘rsatkichlarni ko‘ring.
              </p>

              <ul className="space-y-3 pt-2 text-sm text-white/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" />
                  <span>Toshkent tumanlari va mintaqalar orasida tezkor almashish</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" />
                  <span>So‘mdagi aniq narx belgilari va tezkor saralash</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" />
                  <span>Mulk egalari uchun bevosita e’lon joylashtirish imkoniyati</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 flex flex-wrap gap-3">
              <Link
                to="/listings?view=map"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#B8924A] hover:bg-[#9F7B38] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Xaritada ko‘rish</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/submit"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-white text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Building2 className="w-4 h-4" />
                <span>Mulk qo‘shish</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PropertyMap properties={properties} heightClass="h-[520px] lg:h-full min-h-[480px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
