import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, CITIES_AND_DISTRICTS } from '../data/properties';
import type { PropertyFilters } from '../types/property';

interface SearchFilterBarProps {
  filters: PropertyFilters;
  onChange: (next: PropertyFilters) => void;
  onReset: () => void;
  totalCount: number;
}

export function SearchFilterBar({
  filters,
  onChange,
  onReset,
  totalCount,
}: SearchFilterBarProps) {
  const cities = Object.keys(CITIES_AND_DISTRICTS);
  const districts = filters.city !== 'Barchasi' ? CITIES_AND_DISTRICTS[filters.city]?.districts ?? [] : [];

  const update = (patch: Partial<PropertyFilters>) => {
    onChange({ ...filters, ...patch });
  };

  return (
    <section
      aria-label="Qidiruv va filtrlar"
      className="bg-white border border-[#E6E3DC] p-5 sm:p-6 space-y-5"
    >
      {/* Top Row: Search input + Deal Type segmented control + Sort */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 relative">
          <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            placeholder="Shahar, tuman, ko‘cha yoki mulk nomini kiriting..."
            className="w-full h-11 pl-10 pr-4 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] placeholder:text-[#71717A] focus:outline-none focus:border-[#B8924A]"
          />
        </div>

        <div className="lg:col-span-4 flex items-center bg-[#F1EFEA] p-1">
          {(['Barchasi', 'Sotiladi', 'Ijaraga'] as const).map((deal) => (
            <button
              key={deal}
              type="button"
              onClick={() => update({ dealType: deal })}
              className={`flex-1 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                filters.dealType === deal
                  ? 'bg-white text-[#161618] shadow-sm'
                  : 'text-[#52525B] hover:text-[#161618]'
              }`}
            >
              {deal === 'Barchasi' ? 'Barcha bitimlar' : deal}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          <select
            value={filters.sortBy}
            onChange={(e) => update({ sortBy: e.target.value as PropertyFilters['sortBy'] })}
            aria-label="Saralash tartibi"
            className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] focus:outline-none focus:border-[#B8924A]"
          >
            <option value="newest">Eng yangi e’lonlar</option>
            <option value="price-asc">Narx: arzonidan qimmatiga</option>
            <option value="price-desc">Narx: qimmatidan arzoniga</option>
            <option value="area-desc">Maydon: kattasidan kichigiga</option>
          </select>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <button
          type="button"
          onClick={() => update({ category: 'Barchasi' })}
          className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
            filters.category === 'Barchasi'
              ? 'bg-[#161618] text-white border-[#161618]'
              : 'bg-[#FAF9F6] text-[#52525B] border-[#E6E3DC] hover:text-[#161618] hover:border-[#B8924A]'
          }`}
        >
          Barcha toifalar
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => update({ category: cat })}
            className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
              filters.category === cat
                ? 'bg-[#161618] text-white border-[#161618]'
                : 'bg-[#FAF9F6] text-[#52525B] border-[#E6E3DC] hover:text-[#161618] hover:border-[#B8924A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Granular Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-[#E6E3DC]">
        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1.5">
            Hudud / Shahar
          </label>
          <select
            value={filters.city}
            onChange={(e) => update({ city: e.target.value, district: 'Barchasi' })}
            className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] focus:outline-none focus:border-[#B8924A]"
          >
            <option value="Barchasi">Barcha shaharlar</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1.5">
            Tuman
          </label>
          <select
            value={filters.district}
            onChange={(e) => update({ district: e.target.value })}
            disabled={filters.city === 'Barchasi'}
            className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] disabled:opacity-50 focus:outline-none focus:border-[#B8924A]"
          >
            <option value="Barchasi">Barcha tumanlar</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1.5">
            Minimal narx (so‘m)
          </label>
          <input
            type="number"
            min={0}
            step={50000000}
            value={filters.minPrice}
            onChange={(e) => update({ minPrice: e.target.value })}
            placeholder="Masalan: 500 000 000"
            className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] tabular-nums placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#B8924A]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1.5">
            Maksimal narx (so‘m)
          </label>
          <input
            type="number"
            min={0}
            step={50000000}
            value={filters.maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })}
            placeholder="Masalan: 10 000 000 000"
            className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] tabular-nums placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#B8924A]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#71717A] mb-1.5">
            Yotoqxonalar soni
          </label>
          <select
            value={filters.bedrooms}
            onChange={(e) => update({ bedrooms: e.target.value })}
            className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm text-[#161618] focus:outline-none focus:border-[#B8924A]"
          >
            <option value="Barchasi">Istalgan</option>
            <option value="1">1+ yotoqxona</option>
            <option value="2">2+ yotoqxona</option>
            <option value="3">3+ yotoqxona</option>
            <option value="4">4+ yotoqxona</option>
            <option value="5">5+ yotoqxona</option>
          </select>
        </div>
      </div>

      {/* Results summary & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#52525B]">
        <div className="flex items-center gap-2 tabular-nums">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#B8924A]" />
          <span>
            Jami <strong className="text-[#161618] font-semibold">{totalCount}</strong> ta mulk topildi
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#161618] hover:text-[#9F7B38] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Filtrlarni tozalash</span>
        </button>
      </div>
    </section>
  );
}
