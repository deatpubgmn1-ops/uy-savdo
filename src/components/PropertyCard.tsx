import { Building2, Heart, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import type { Property } from '../types/property';
import { formatArea, formatUZS } from '../utils/format';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useMarketplace();
  const [imgError, setImgError] = useState(false);
  const fav = isFavorite(property.id);
  const cover = property.images[0];

  return (
    <article className="group bg-white border border-[#E6E3DC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8924A]/60 hover:shadow-[0_12px_32px_-12px_rgba(22,22,24,0.12)] flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F1EFEA]">
        <Link
          to={`/property/${property.id}`}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
          aria-label={property.title}
        >
          {!imgError && cover ? (
            <img
              src={cover.url}
              alt={`${property.title} — ${property.city}, ${property.district}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              style={{ objectPosition: cover.objectPosition }}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F1EFEA] to-[#E6E3DC] text-[#52525B] p-6 text-center">
              <Building2 className="w-8 h-8 text-[#B8924A]" />
              <span className="text-xs font-medium text-[#161618] line-clamp-2">{property.title}</span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
          <span className="pointer-events-none absolute bottom-3 left-3.5 text-xs font-medium tracking-wide text-white/95">
            {property.dealType} · {property.id}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          aria-label={fav ? 'Saralanganlardan olib tashlash' : 'Saralanganlarga qo‘shish'}
          aria-pressed={fav}
          className={`absolute top-3 right-3 w-10 h-10 flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] ${
            fav
              ? 'bg-[#161618] text-[#D4B475]'
              : 'bg-white/90 text-[#161618] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-[#D4B475]' : ''}`} />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#71717A]">
            <span className="font-medium text-[#9F7B38]">{property.category}</span>
            <span aria-hidden="true">·</span>
            <span>{property.renovation}</span>
          </div>

          <Link
            to={`/property/${property.id}`}
            className="block focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-sans text-[16px] font-semibold leading-snug text-[#161618] group-hover:text-[#9F7B38] transition-colors line-clamp-2">
              {property.title}
            </h3>
          </Link>

          <p className="flex items-center gap-1.5 text-[13px] text-[#52525B] truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B8924A]" />
            <span className="truncate">
              {property.city}, {property.district}
            </span>
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#E6E3DC] flex items-baseline justify-between gap-3">
          <span className="text-[15px] font-semibold text-[#161618] tabular-nums whitespace-nowrap">
            {formatUZS(property.priceUZS, property.dealType)}
          </span>
          <span className="text-xs text-[#52525B] tabular-nums whitespace-nowrap">
            {formatArea(property.areaSqm, property.landAreaSotix)}
            {property.rooms > 0 ? ` · ${property.rooms} xona` : ''}
          </span>
        </div>
      </div>
    </article>
  );
}
