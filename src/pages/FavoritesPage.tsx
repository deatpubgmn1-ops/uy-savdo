import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PropertyCard } from '../components/PropertyCard';
import { useMarketplace } from '../context/MarketplaceContext';
import { formatArea, formatPricePerSqm, formatUZS } from '../utils/format';

export function FavoritesPage() {
  const { properties, favorites, toggleFavorite } = useMarketplace();

  const favoriteProperties = useMemo(
    () => properties.filter((p) => favorites.includes(p.id)),
    [properties, favorites]
  );

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E6E3DC]">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-1.5">
            Shaxsiy kolleksiya
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#161618]">
            Saralangan mulklar ({favoriteProperties.length})
          </h1>
        </div>
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#161618] hover:text-[#9F7B38] transition-colors"
        >
          <span>Katalogdan qo‘shish</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {favoriteProperties.length === 0 ? (
        <div className="bg-white border border-[#E6E3DC] p-12 sm:p-16 text-center space-y-5">
          <div className="w-12 h-12 mx-auto border border-[#E6E3DC] bg-[#FAF9F6] flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#B8924A]" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold text-[#161618]">
              Saralangan mulklar ro‘yxati bo‘sh
            </h2>
            <p className="text-sm text-[#52525B] max-w-md mx-auto">
              O‘zingizga ma’qul kelgan kvartira, hovli yoki tijorat binolarini yurakcha belgisi orqali saqlab qo‘ying va ularni yonma-yon solishtiring.
            </p>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#161618] text-white text-sm font-medium hover:bg-[#2A2A2E] transition-colors"
          >
            <span>Katalogga o‘tish</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {favoriteProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {favoriteProperties.length >= 2 && (
            <section className="space-y-5 pt-6 border-t border-[#E6E3DC]">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38] mb-1">
                  Tahliliy solishtirma
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#161618]">
                  Saralangan mulklar qiyosiy jadvali
                </h2>
              </div>

              <div className="overflow-x-auto bg-white border border-[#E6E3DC]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#E6E3DC] bg-[#FAF9F6] text-xs text-[#71717A]">
                      <th className="py-3.5 px-4 font-medium">Mulk nomi</th>
                      <th className="py-3.5 px-4 font-medium">Toifa</th>
                      <th className="py-3.5 px-4 font-medium">Joylashuv</th>
                      <th className="py-3.5 px-4 font-medium">Narx</th>
                      <th className="py-3.5 px-4 font-medium">1 m² narxi</th>
                      <th className="py-3.5 px-4 font-medium">Maydon</th>
                      <th className="py-3.5 px-4 font-medium">Xonalar</th>
                      <th className="py-3.5 px-4 font-medium text-right">Amal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFEA]">
                    {favoriteProperties.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF9F6]/60">
                        <td className="py-3.5 px-4 font-medium text-[#161618] max-w-[240px]">
                          <Link
                            to={`/property/${p.id}`}
                            className="hover:text-[#9F7B38] line-clamp-1"
                          >
                            {p.title}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 text-[#52525B] whitespace-nowrap">
                          {p.category}
                        </td>
                        <td className="py-3.5 px-4 text-[#52525B] whitespace-nowrap">
                          {p.city}, {p.district}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#161618] tabular-nums whitespace-nowrap">
                          {formatUZS(p.priceUZS, p.dealType)}
                        </td>
                        <td className="py-3.5 px-4 text-[#52525B] tabular-nums whitespace-nowrap">
                          {p.dealType === 'Sotiladi'
                            ? formatPricePerSqm(p.priceUZS, p.areaSqm)
                            : '—'}
                        </td>
                        <td className="py-3.5 px-4 text-[#52525B] tabular-nums whitespace-nowrap">
                          {formatArea(p.areaSqm, p.landAreaSotix)}
                        </td>
                        <td className="py-3.5 px-4 text-[#52525B] tabular-nums whitespace-nowrap">
                          {p.rooms > 0 ? `${p.rooms} xona` : '—'}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(p.id)}
                            className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-red-700"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>O‘chirish</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
