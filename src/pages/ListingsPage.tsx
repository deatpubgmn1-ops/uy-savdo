import { ChevronLeft, ChevronRight, Grid3X3, Map as MapIcon, SplitSquareHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyMap } from '../components/PropertyMap';
import { SearchFilterBar } from '../components/SearchFilterBar';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES } from '../data/properties';
import type { DealType, PropertyCategory, PropertyFilters } from '../types/property';

type ViewMode = 'grid' | 'split' | 'map';

const PAGE_SIZE = 12;

export function ListingsPage() {
  const { properties } = useMarketplace();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category');
  const validCategory = CATEGORIES.includes(initialCategory as PropertyCategory)
    ? (initialCategory as PropertyCategory)
    : 'Barchasi';

  const initialDeal = searchParams.get('deal');
  const validDeal: DealType | 'Barchasi' =
    initialDeal === 'Sotiladi' || initialDeal === 'Ijaraga' ? initialDeal : 'Barchasi';

  const initialView = searchParams.get('view');
  const [viewMode, setViewMode] = useState<ViewMode>(
    initialView === 'map' ? 'map' : initialView === 'split' ? 'split' : 'grid'
  );

  const [filters, setFilters] = useState<PropertyFilters>({
    query: searchParams.get('q') ?? '',
    city: searchParams.get('city') ?? 'Barchasi',
    district: searchParams.get('district') ?? 'Barchasi',
    category: validCategory,
    dealType: validDeal,
    minPrice: '',
    maxPrice: '',
    bedrooms: 'Barchasi',
    sortBy: 'newest',
  });

  const [page, setPage] = useState(1);
  const [selectedMapPropertyId, setSelectedMapPropertyId] = useState<string | null>(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    const deal = searchParams.get('deal');
    const cityParam = searchParams.get('city');
    const qParam = searchParams.get('q');
    const viewParam = searchParams.get('view');

    if (viewParam === 'map' || viewParam === 'split' || viewParam === 'grid') {
      setViewMode(viewParam);
    }

    setFilters((prev) => ({
      ...prev,
      category: CATEGORIES.includes(cat as PropertyCategory)
        ? (cat as PropertyCategory)
        : prev.category,
      dealType: deal === 'Sotiladi' || deal === 'Ijaraga' ? deal : prev.dealType,
      city: cityParam || prev.city,
      query: qParam !== null ? qParam : prev.query,
    }));
  }, [searchParams]);

  const filteredProperties = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const minP = filters.minPrice ? Number(filters.minPrice) : null;
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : null;
    const minBed = filters.bedrooms !== 'Barchasi' ? Number(filters.bedrooms) : null;

    const result = properties.filter((p) => {
      if (filters.dealType !== 'Barchasi' && p.dealType !== filters.dealType) return false;
      if (filters.category !== 'Barchasi' && p.category !== filters.category) return false;
      if (filters.city !== 'Barchasi' && p.city !== filters.city) return false;
      if (filters.district !== 'Barchasi' && p.district !== filters.district) return false;
      if (minP !== null && p.priceUZS < minP) return false;
      if (maxP !== null && p.priceUZS > maxP) return false;
      if (minBed !== null && p.bedrooms < minBed) return false;

      if (q) {
        const haystack =
          `${p.id} ${p.title} ${p.city} ${p.district} ${p.address} ${p.category} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...result];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.priceUZS - b.priceUZS);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceUZS - a.priceUZS);
        break;
      case 'area-desc':
        sorted.sort(
          (a, b) =>
            (b.areaSqm || (b.landAreaSotix ?? 0) * 100) -
            (a.areaSqm || (a.landAreaSotix ?? 0) * 100)
        );
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
    }

    return sorted;
  }, [properties, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pagedProperties = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProperties.slice(start, start + PAGE_SIZE);
  }, [filteredProperties, safePage]);

  const handleFilterChange = (next: PropertyFilters) => {
    setFilters(next);
    setPage(1);
  };

  const handleReset = () => {
    setFilters({
      query: '',
      city: 'Barchasi',
      district: 'Barchasi',
      category: 'Barchasi',
      dealType: 'Barchasi',
      minPrice: '',
      maxPrice: '',
      bedrooms: 'Barchasi',
      sortBy: 'newest',
    });
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
      {/* Page Title & View Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6E3DC]">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-1.5">
            ESTATEPRO Katalogi
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#161618] text-balance">
            Ko‘chmas mulklar katalogi
          </h1>
        </div>

        <div className="inline-flex items-center bg-[#F1EFEA] p-1 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'grid'
                ? 'bg-white text-[#161618] shadow-sm'
                : 'text-[#52525B] hover:text-[#161618]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>Katalog</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'split'
                ? 'bg-white text-[#161618] shadow-sm'
                : 'text-[#52525B] hover:text-[#161618]'
            }`}
          >
            <SplitSquareHorizontal className="w-3.5 h-3.5" />
            <span>Yonma-yon xarita</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              viewMode === 'map'
                ? 'bg-white text-[#161618] shadow-sm'
                : 'text-[#52525B] hover:text-[#161618]'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Xarita ko‘rinishi</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <SearchFilterBar
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        totalCount={filteredProperties.length}
      />

      {/* Empty State */}
      {filteredProperties.length === 0 ? (
        <div className="bg-white border border-[#E6E3DC] p-12 text-center space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#161618]">
            So‘rovingiz bo‘yicha mulklar topilmadi
          </h2>
          <p className="text-sm text-[#52525B] max-w-md mx-auto">
            Tanlangan narx oralig‘i, tuman yoki yotoqxona parametrlarini yumshatib qayta urinib ko‘ring.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 bg-[#161618] text-white text-sm font-medium hover:bg-[#2A2A2E] transition-colors"
          >
            Barcha filtrlarni tozalash
          </button>
        </div>
      ) : viewMode === 'map' ? (
        <PropertyMap
          properties={filteredProperties}
          selectedId={selectedMapPropertyId}
          onSelectProperty={(prop) => setSelectedMapPropertyId(prop?.id ?? null)}
          heightClass="h-[640px]"
        />
      ) : viewMode === 'split' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pagedProperties.map((property) => (
              <div
                key={property.id}
                onMouseEnter={() => setSelectedMapPropertyId(property.id)}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <PropertyMap
              properties={filteredProperties}
              selectedId={selectedMapPropertyId}
              onSelectProperty={(prop) => setSelectedMapPropertyId(prop?.id ?? null)}
              heightClass="h-[620px]"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {pagedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {filteredProperties.length > PAGE_SIZE && viewMode !== 'map' && (
        <nav
          aria-label="Sahifalash"
          className="pt-6 border-t border-[#E6E3DC] flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-xs text-[#52525B] tabular-nums">
            Sahifa {safePage} / {totalPages} · Ko‘rsatilmoqda:{' '}
            {(safePage - 1) * PAGE_SIZE + 1}–
            {Math.min(safePage * PAGE_SIZE, filteredProperties.length)} (jami{' '}
            {filteredProperties.length})
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="h-9 px-3 border border-[#E6E3DC] bg-white text-xs font-medium text-[#161618] disabled:opacity-40 hover:border-[#B8924A] inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Oldingi</span>
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              if (
                totalPages > 7 &&
                pNum !== 1 &&
                pNum !== totalPages &&
                Math.abs(pNum - safePage) > 1
              ) {
                if (pNum === 2 || pNum === totalPages - 1) {
                  return (
                    <span key={pNum} className="px-1.5 text-xs text-[#71717A]">
                      ...
                    </span>
                  );
                }
                return null;
              }
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => {
                    setPage(pNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-9 h-9 text-xs font-medium tabular-nums border transition-colors ${
                    safePage === pNum
                      ? 'bg-[#161618] text-white border-[#161618]'
                      : 'bg-white text-[#161618] border-[#E6E3DC] hover:border-[#B8924A]'
                  }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="h-9 px-3 border border-[#E6E3DC] bg-white text-xs font-medium text-[#161618] disabled:opacity-40 hover:border-[#B8924A] inline-flex items-center gap-1"
            >
              <span>Keyingi</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
