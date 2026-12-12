import type { Property } from '../types/property';

interface ArchitecturalFloorplanProps {
  property: Property;
}

export function ArchitecturalFloorplan({ property }: ArchitecturalFloorplanProps) {
  const rooms = Math.max(1, Math.min(8, property.rooms || 2));
  const isLand = property.category === 'Yer uchastkalari';
  const seed = property.id
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const widthMeters = Math.max(10, Math.round(Math.sqrt((property.areaSqm || 400) * 1.35)));
  const heightMeters = Math.max(8, Math.round((property.areaSqm || 400) / widthMeters));

  return (
    <div className="bg-[#FAF9F6] border border-[#E6E3DC] p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-[#E6E3DC]">
        <div>
          <p className="text-xs text-[#9F7B38] font-medium">Me’moriy chizma</p>
          <h4 className="font-display text-2xl font-semibold text-[#161618]">
            {isLand ? 'Yer uchastkasi bosh rejasi' : 'Qavat tarhi va makon taqsimoti'}
          </h4>
        </div>
        <div className="text-right text-xs text-[#52525B] tabular-nums font-mono">
          <div>Loyiha kodi: {property.id}</div>
          <div>
            O‘lchov: {widthMeters}m × {heightMeters}m · {property.areaSqm > 0 ? `${property.areaSqm} m²` : `${property.landAreaSotix} sotix`}
          </div>
        </div>
      </div>

      <svg
        viewBox="0 0 640 360"
        className="w-full h-auto bg-white border border-[#E6E3DC]"
        role="img"
        aria-label={`${property.title} me’moriy chizmasi`}
      >
        <defs>
          <pattern id={`grid-${property.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1EFEA" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#grid-${property.id})`} />

        {/* Outer Architectural Wall */}
        <rect
          x="60"
          y="40"
          width="520"
          height="260"
          fill="#FAF9F6"
          stroke="#161618"
          strokeWidth="3"
        />

        {isLand ? (
          <>
            {/* Land Plot setback zone */}
            <rect
              x="95"
              y="72"
              width="450"
              height="196"
              fill="none"
              stroke="#B8924A"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text x="320" y="165" textAnchor="middle" fill="#161618" fontSize="15" fontWeight="600">
              Qurilish uchun ruxsat etilgan hudud
            </text>
            <text x="320" y="190" textAnchor="middle" fill="#71717A" fontSize="12">
              {property.landAreaSotix} sotix · Kommunikatsiyalar ulangan
            </text>
            {/* Entrance gate */}
            <line x1="270" y1="300" x2="370" y2="300" stroke="#B8924A" strokeWidth="5" />
            <text x="320" y="324" textAnchor="middle" fill="#52525B" fontSize="11">
              Asosiy kirish darvozasi ({property.address})
            </text>
          </>
        ) : (
          <>
            {/* Living / Central Hall */}
            <rect
              x="60"
              y="40"
              width={240 + (seed % 40)}
              height="155"
              fill="#FFFFFF"
              stroke="#161618"
              strokeWidth="1.5"
            />
            <text
              x={180 + (seed % 20)}
              y="112"
              textAnchor="middle"
              fill="#161618"
              fontSize="13"
              fontWeight="600"
            >
              {property.category === 'Ofislar' || property.category === 'Tijorat binolari'
                ? 'Asosiy zal / Ochiq makon'
                : 'Keng mehmonxona'}
            </text>
            <text
              x={180 + (seed % 20)}
              y="132"
              textAnchor="middle"
              fill="#71717A"
              fontSize="11"
            >
              {Math.round((property.areaSqm || 120) * 0.34)} m²
            </text>

            {/* Kitchen / Dining or Conference */}
            <rect
              x="60"
              y="195"
              width={240 + (seed % 40)}
              height="105"
              fill="#FFFFFF"
              stroke="#161618"
              strokeWidth="1.5"
            />
            <text
              x={180 + (seed % 20)}
              y="245"
              textAnchor="middle"
              fill="#161618"
              fontSize="12"
              fontWeight="500"
            >
              {property.category === 'Ofislar' ? 'Muzokara xonasi' : 'Oshxona va ovqatlanish'}
            </text>
            <text
              x={180 + (seed % 20)}
              y="264"
              textAnchor="middle"
              fill="#71717A"
              fontSize="11"
            >
              {Math.round((property.areaSqm || 120) * 0.18)} m²
            </text>

            {/* Partitioned Rooms on the right */}
            {Array.from({ length: Math.min(4, Math.max(2, rooms - 1)) }).map((_, idx, arr) => {
              const startX = 300 + (seed % 40);
              const totalW = 580 - startX;
              const cellH = 260 / arr.length;
              const y = 40 + idx * cellH;
              const roomLabel =
                property.category === 'Ofislar' || property.category === 'Tijorat binolari'
                  ? `Kabinet ${idx + 1}`
                  : idx === arr.length - 1
                  ? 'Sanuzel va kiyimxona'
                  : `Yotoqxona ${idx + 1}`;
              return (
                <g key={idx}>
                  <rect
                    x={startX}
                    y={y}
                    width={totalW}
                    height={cellH}
                    fill={idx === arr.length - 1 ? '#F1EFEA' : '#FFFFFF'}
                    stroke="#161618"
                    strokeWidth="1.5"
                  />
                  <text
                    x={startX + totalW / 2}
                    y={y + cellH / 2}
                    textAnchor="middle"
                    fill="#161618"
                    fontSize="11.5"
                    fontWeight="500"
                  >
                    {roomLabel}
                  </text>
                </g>
              );
            })}

            {/* Terrace / Window Highlight */}
            <line x1="90" y1="40" x2="270" y2="40" stroke="#B8924A" strokeWidth="4" />
            <text x="180" y="28" textAnchor="middle" fill="#9F7B38" fontSize="11" fontWeight="500">
              Panoramali vitraj chizig‘i
            </text>
          </>
        )}

        {/* Dimension Scale Bar */}
        <line x1="60" y1="322" x2="210" y2="322" stroke="#161618" strokeWidth="1.2" />
        <line x1="60" y1="317" x2="60" y2="327" stroke="#161618" strokeWidth="1.2" />
        <line x1="210" y1="317" x2="210" y2="327" stroke="#161618" strokeWidth="1.2" />
        <text x="135" y="340" textAnchor="middle" fill="#52525B" fontSize="10.5">
          Masshtab 1:100 · {property.floor}/{property.totalFloors}-qavat
        </text>

        {/* North compass mark */}
        <g transform="translate(560, 326)">
          <circle cx="0" cy="0" r="14" fill="none" stroke="#B8924A" strokeWidth="1.2" />
          <path d="M 0 -10 L 4 4 L 0 1 L -4 4 Z" fill="#161618" />
          <text x="0" y="24" textAnchor="middle" fill="#71717A" fontSize="9">
            SHIMOL
          </text>
        </g>
      </svg>
    </div>
  );
}
