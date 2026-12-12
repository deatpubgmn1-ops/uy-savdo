import { ArrowUpRight, Compass, Heart, Layers, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import type { Property } from '../types/property';
import { formatArea, formatCompactUZS, formatUZS } from '../utils/format';

interface PropertyMapProps {
  properties: Property[];
  selectedId?: string | null;
  onSelectProperty?: (property: Property | null) => void;
  heightClass?: string;
}

type MapFocus = 'uzbekistan' | 'tashkent';

const UZ_BOUNDS = {
  minLat: 39.2,
  maxLat: 41.8,
  minLng: 64.0,
  maxLng: 72.8,
};

const TASHKENT_BOUNDS = {
  minLat: 41.22,
  maxLat: 41.40,
  minLng: 69.16,
  maxLng: 69.40,
};

export function PropertyMap({
  properties,
  selectedId,
  onSelectProperty,
  heightClass = 'h-[560px]',
}: PropertyMapProps) {
  const { isFavorite, toggleFavorite } = useMarketplace();
  const [focus, setFocus] = useState<MapFocus>('tashkent');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(
    properties[0]?.id ?? null
  );
  const draggingRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );

  const activeId = selectedId !== undefined ? selectedId : internalSelectedId;
  const activeProperty = useMemo(
    () => properties.find((p) => p.id === activeId) ?? null,
    [properties, activeId]
  );

  const handleSelect = (prop: Property | null) => {
    setInternalSelectedId(prop ? prop.id : null);
    onSelectProperty?.(prop);
  };

  const bounds = focus === 'tashkent' ? TASHKENT_BOUNDS : UZ_BOUNDS;

  const visiblePins = useMemo(() => {
    const filtered =
      focus === 'tashkent'
        ? properties.filter(
            (p) =>
              p.lat >= TASHKENT_BOUNDS.minLat - 0.05 &&
              p.lat <= TASHKENT_BOUNDS.maxLat + 0.05 &&
              p.lng >= TASHKENT_BOUNDS.minLng - 0.05 &&
              p.lng <= TASHKENT_BOUNDS.maxLng + 0.05
          )
        : properties;

    return filtered.slice(0, 65).map((p) => {
      const xPct =
        ((p.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 84 + 8;
      const yPct =
        (1 - (p.lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 78 + 11;
      return {
        property: p,
        xPct: Math.max(6, Math.min(94, xPct)),
        yPct: Math.max(8, Math.min(90, yPct)),
      };
    });
  }, [properties, focus, bounds]);

  const cityHubs = [
    { name: 'Toshkent', lat: 41.3111, lng: 69.2797 },
    { name: 'Bo‘stonliq', lat: 41.5522, lng: 69.9214 },
    { name: 'Samarqand', lat: 39.6542, lng: 66.9597 },
    { name: 'Buxoro', lat: 39.7747, lng: 64.4286 },
    { name: 'Farg‘ona', lat: 40.3842, lng: 71.7843 },
    { name: 'Namangan', lat: 41.0011, lng: 71.6726 },
    { name: 'Andijon', lat: 40.7821, lng: 72.3442 },
  ];

  const tashkentZones = [
    { name: 'Yunusobod', x: 52, y: 22 },
    { name: 'Mirzo Ulug‘bek', x: 74, y: 34 },
    { name: 'Shayxontohur', x: 35, y: 39 },
    { name: 'Mirobod', x: 54, y: 54 },
    { name: 'Yakkasaroy', x: 46, y: 67 },
    { name: 'Chilonzor', x: 26, y: 66 },
    { name: 'Yashnobod', x: 72, y: 60 },
  ];

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className={`relative w-full ${heightClass} bg-[#EFECE5] border border-[#E6E3DC] overflow-hidden select-none`}>
      {/* Top Map Toolbar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center bg-white/95 backdrop-blur-sm border border-[#E6E3DC] p-1">
          <button
            type="button"
            onClick={() => {
              setFocus('tashkent');
              resetView();
            }}
            className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              focus === 'tashkent'
                ? 'bg-[#161618] text-white'
                : 'text-[#52525B] hover:text-[#161618]'
            }`}
          >
            Toshkent xaritasi
          </button>
          <button
            type="button"
            onClick={() => {
              setFocus('uzbekistan');
              resetView();
            }}
            className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              focus === 'uzbekistan'
                ? 'bg-[#161618] text-white'
                : 'text-[#52525B] hover:text-[#161618]'
            }`}
          >
            O‘zbekiston hududlari
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-1 bg-white/95 backdrop-blur-sm border border-[#E6E3DC] p-1">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 text-xs text-[#52525B] tabular-nums">
            <Layers className="w-3.5 h-3.5 text-[#B8924A]" />
            {visiblePins.length} ta obyekt
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.25).toFixed(2))))}
            aria-label="Xaritani yaqinlashtirish"
            className="w-8 h-8 flex items-center justify-center text-[#161618] hover:bg-[#F1EFEA] transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.25).toFixed(2))))}
            aria-label="Xaritani uzoqlashtirish"
            className="w-8 h-8 flex items-center justify-center text-[#161618] hover:bg-[#F1EFEA] transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Xarita markazini tiklash"
            className="w-8 h-8 flex items-center justify-center text-[#161618] hover:bg-[#F1EFEA] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Pannable Architectural Map Canvas */}
      <div
        className="w-full h-full cursor-grab active:cursor-grabbing relative"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button, a')) return;
          draggingRef.current = {
            startX: e.clientX,
            startY: e.clientY,
            origX: pan.x,
            origY: pan.y,
          };
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          setPan({
            x: draggingRef.current.origX + (e.clientX - draggingRef.current.startX),
            y: draggingRef.current.origY + (e.clientY - draggingRef.current.startY),
          });
        }}
        onPointerUp={() => {
          draggingRef.current = null;
        }}
        onPointerLeave={() => {
          draggingRef.current = null;
        }}
      >
        <div
          className="w-full h-full relative transition-transform duration-150 ease-out"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          {/* Architectural Vector Map Layer */}
          <svg
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2DED4" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="1000" height="600" fill="#F4F1EA" />
            <rect width="1000" height="600" fill="url(#map-grid)" />

            {focus === 'tashkent' ? (
              <>
                {/* Green parks & botanical zones */}
                <ellipse cx="640" cy="210" rx="85" ry="48" fill="#E4EAE0" />
                <ellipse cx="480" cy="310" rx="60" ry="38" fill="#E4EAE0" />
                <ellipse cx="320" cy="240" rx="52" ry="32" fill="#E4EAE0" />

                {/* Anhor & Chirchiq waterways */}
                <path
                  d="M 420 0 C 440 160, 410 290, 465 420 C 495 495, 470 550, 450 600"
                  fill="none"
                  stroke="#D3DFE4"
                  strokeWidth="11"
                />
                <path
                  d="M 880 80 C 810 220, 760 360, 670 600"
                  fill="none"
                  stroke="#D3DFE4"
                  strokeWidth="16"
                />

                {/* Major ring & arterial boulevards */}
                <ellipse
                  cx="490"
                  cy="310"
                  rx="360"
                  ry="225"
                  fill="none"
                  stroke="#DFDBD0"
                  strokeWidth="6"
                />
                <ellipse
                  cx="490"
                  cy="310"
                  rx="215"
                  ry="135"
                  fill="none"
                  stroke="#E5E1D7"
                  strokeWidth="3.5"
                />
                <line x1="120" y1="320" x2="890" y2="275" stroke="#DDD8CD" strokeWidth="4" />
                <line x1="495" y1="30" x2="465" y2="570" stroke="#DDD8CD" strokeWidth="4" />
                <line x1="230" y1="495" x2="770" y2="145" stroke="#E2DDD2" strokeWidth="3" />
              </>
            ) : (
              <>
                {/* Stylized Uzbekistan regional corridors */}
                <path
                  d="M 80 390 Q 250 370 390 385 T 650 215 T 900 280"
                  fill="none"
                  stroke="#DDD8CD"
                  strokeWidth="5"
                />
                <path
                  d="M 550 110 Q 610 180 650 215 T 830 230"
                  fill="none"
                  stroke="#E2DDD2"
                  strokeWidth="3.5"
                />
                <path
                  d="M 110 340 C 260 440, 430 470, 610 420"
                  fill="none"
                  stroke="#D3DFE4"
                  strokeWidth="8"
                />
              </>
            )}
          </svg>

          {/* District / City Watermark Labels */}
          {focus === 'tashkent'
            ? tashkentZones.map((zone) => (
                <div
                  key={zone.name}
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-[11px] font-medium tracking-wider uppercase text-[#8A857B]/85"
                >
                  {zone.name}
                </div>
              ))
            : cityHubs.map((hub) => {
                const xPct =
                  ((hub.lng - UZ_BOUNDS.minLng) / (UZ_BOUNDS.maxLng - UZ_BOUNDS.minLng)) * 84 + 8;
                const yPct =
                  (1 - (hub.lat - UZ_BOUNDS.minLat) / (UZ_BOUNDS.maxLat - UZ_BOUNDS.minLat)) * 78 +
                  11;
                return (
                  <div
                    key={hub.name}
                    style={{ left: `${xPct}%`, top: `${yPct}%` }}
                    className="pointer-events-none absolute -translate-x-1/2 translate-y-4 text-[11px] font-semibold tracking-wider uppercase text-[#7A756B]"
                  >
                    {hub.name}
                  </div>
                );
              })}

          {/* Interactive Price Pins */}
          {visiblePins.map(({ property, xPct, yPct }) => {
            const isSelected = activeProperty?.id === property.id;
            return (
              <button
                key={property.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(property);
                }}
                style={{ left: `${xPct}%`, top: `${yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-all duration-150 whitespace-nowrap shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] ${
                  isSelected
                    ? 'z-20 bg-[#B8924A] text-white scale-110 ring-2 ring-white'
                    : 'z-10 bg-[#161618] text-white hover:bg-[#B8924A] hover:z-20'
                }`}
                title={`${property.title} — ${formatUZS(property.priceUZS, property.dealType)}`}
              >
                {formatCompactUZS(property.priceUZS)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compass indicator */}
      <div className="hidden sm:flex items-center gap-1.5 absolute bottom-4 right-4 z-10 bg-white/90 border border-[#E6E3DC] px-2.5 py-1.5 text-[11px] text-[#52525B]">
        <Compass className="w-3.5 h-3.5 text-[#B8924A]" />
        <span>Surish va yaqinlashtirish faol</span>
      </div>

      {/* Floating Selected Property Card */}
      {activeProperty && (
        <div className="absolute bottom-4 left-4 z-30 w-[calc(100%-2rem)] sm:w-[340px] bg-white border border-[#E6E3DC] shadow-[0_18px_40px_-14px_rgba(22,22,24,0.22)]">
          <div className="flex gap-3.5 p-3.5">
            <Link
              to={`/property/${activeProperty.id}`}
              className="w-24 h-24 shrink-0 overflow-hidden bg-[#F1EFEA]"
            >
              <img
                src={activeProperty.images[0]?.url}
                alt={activeProperty.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </Link>

            <div className="min-w-0 flex-1 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] text-[#9F7B38] font-medium truncate">
                    {activeProperty.category} · {activeProperty.dealType}
                  </p>
                  <Link
                    to={`/property/${activeProperty.id}`}
                    className="text-sm font-semibold text-[#161618] hover:text-[#9F7B38] transition-colors line-clamp-1"
                  >
                    {activeProperty.title}
                  </Link>
                  <p className="text-xs text-[#71717A] truncate">
                    {activeProperty.city}, {activeProperty.district}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(null)}
                  aria-label="Oldindan ko‘rishni yopish"
                  className="p-1 text-[#71717A] hover:text-[#161618]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <div>
                  <p className="text-xs font-semibold text-[#161618] tabular-nums">
                    {formatUZS(activeProperty.priceUZS, activeProperty.dealType)}
                  </p>
                  <p className="text-[11px] text-[#71717A] tabular-nums">
                    {formatArea(activeProperty.areaSqm, activeProperty.landAreaSotix)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(activeProperty.id)}
                    aria-label="Saralash"
                    className="w-8 h-8 border border-[#E6E3DC] flex items-center justify-center hover:border-[#B8924A]"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isFavorite(activeProperty.id) ? 'fill-[#B8924A] text-[#B8924A]' : 'text-[#52525B]'
                      }`}
                    />
                  </button>
                  <Link
                    to={`/property/${activeProperty.id}`}
                    className="inline-flex items-center gap-1 px-2.5 h-8 bg-[#161618] text-white text-xs font-medium hover:bg-[#2A2A2E] transition-colors whitespace-nowrap"
                  >
                    <span>Ko‘rish</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
