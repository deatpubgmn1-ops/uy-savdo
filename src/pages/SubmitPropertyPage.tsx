import { CheckCircle2, Upload } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES, CITIES_AND_DISTRICTS, PROPERTY_IMAGES } from '../data/properties';
import type { DealType, Property, PropertyCategory, RenovationType } from '../types/property';

const PHOTO_PRESETS: { label: string; key: keyof typeof PROPERTY_IMAGES; url: string }[] = [
  { label: 'Zamonaviy villa', key: 'villa', url: PROPERTY_IMAGES.villa },
  { label: 'Penthaus kvartira', key: 'apartment', url: PROPERTY_IMAGES.apartment },
  { label: 'Hovli uy', key: 'house', url: PROPERTY_IMAGES.house },
  { label: 'Tijorat binosi', key: 'commercial', url: PROPERTY_IMAGES.commercial },
  { label: 'Ijroiya ofisi', key: 'office', url: PROPERTY_IMAGES.office },
  { label: 'Yangi majmua', key: 'development', url: PROPERTY_IMAGES.development },
];

export function SubmitPropertyPage() {
  const { addProperty } = useMarketplace();
  const navigate = useNavigate();

  const cities = Object.keys(CITIES_AND_DISTRICTS);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PropertyCategory>('Kvartiralar');
  const [dealType, setDealType] = useState<DealType>('Sotiladi');
  const [priceUZS, setPriceUZS] = useState('');
  const [city, setCity] = useState(cities[0]);
  const [district, setDistrict] = useState(CITIES_AND_DISTRICTS[cities[0]].districts[0]);
  const [address, setAddress] = useState('');
  const [areaSqm, setAreaSqm] = useState('');
  const [landAreaSotix, setLandAreaSotix] = useState('');
  const [rooms, setRooms] = useState('3');
  const [bedrooms, setBedrooms] = useState('2');
  const [bathrooms, setBathrooms] = useState('2');
  const [floor, setFloor] = useState('4');
  const [totalFloors, setTotalFloors] = useState('9');
  const [yearBuilt, setYearBuilt] = useState('2025');
  const [renovation, setRenovation] = useState<RenovationType>('Yevrota’mir');
  const [description, setDescription] = useState('');
  const [selectedPresetUrl, setSelectedPresetUrl] = useState<string>(PROPERTY_IMAGES.apartment);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [error, setError] = useState('');

  const availableDistricts = CITIES_AND_DISTRICTS[city]?.districts ?? [];

  const handleCityChange = (newCity: string) => {
    setCity(newCity);
    const list = CITIES_AND_DISTRICTS[newCity]?.districts ?? [];
    setDistrict(list[0] ?? '');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const numericPrice = Number(priceUZS);
    const numericArea = Number(areaSqm || 0);
    const numericSotix = landAreaSotix ? Number(landAreaSotix) : undefined;

    if (title.trim().length < 5) {
      setError('Mulk sarlavhasi kamida 5 ta belgidan iborat bo‘lishi kerak.');
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setError('Iltimos, to‘g‘ri narxni so‘mda kiriting.');
      return;
    }
    if (category !== 'Yer uchastkalari' && numericArea <= 0) {
      setError('Iltimos, umumiy maydonni m² da kiriting.');
      return;
    }
    if (sellerName.trim().length < 2 || sellerPhone.trim().length < 7) {
      setError('Mulk egasi yoki vakilining ismi va telefon raqamini kiriting.');
      return;
    }

    const cityCoords = CITIES_AND_DISTRICTS[city] ?? CITIES_AND_DISTRICTS.Toshkent;
    const primaryUrl = uploadedPreview || selectedPresetUrl;
    const newId = `EP-${Math.floor(2000 + Math.random() * 7999)}`;

    const newProperty: Property = {
      id: newId,
      title: title.trim(),
      category,
      dealType,
      priceUZS: numericPrice,
      city,
      district,
      address: address.trim() || 'Markaziy ko‘cha',
      lat: Number((cityCoords.lat + (Math.random() - 0.5) * 0.03).toFixed(5)),
      lng: Number((cityCoords.lng + (Math.random() - 0.5) * 0.04).toFixed(5)),
      areaSqm: category === 'Yer uchastkalari' ? 0 : numericArea,
      landAreaSotix: numericSotix,
      rooms: category === 'Yer uchastkalari' ? 0 : Number(rooms) || 1,
      bedrooms: category === 'Yer uchastkalari' ? 0 : Number(bedrooms) || 0,
      bathrooms: category === 'Yer uchastkalari' ? 0 : Number(bathrooms) || 1,
      floor: Number(floor) || 1,
      totalFloors: Number(totalFloors) || 1,
      yearBuilt: Number(yearBuilt) || 2025,
      renovation,
      description:
        description.trim() ||
        `${city}, ${district} hududida joylashgan ${title.trim()}. Barcha hujjatlar rasmiylashtirilgan, ko‘rikka tayyor.`,
      specifications: [
        { label: 'Kadastr holati', value: 'Tasdiqlangan' },
        { label: 'Qurilish yili', value: `${yearBuilt}-yil` },
        { label: 'Ta’mir holati', value: renovation },
        {
          label: 'Maydon',
          value:
            category === 'Yer uchastkalari'
              ? `${numericSotix ?? 8} sotix`
              : `${numericArea} m²`,
        },
      ],
      amenities: [
        'Barcha kommunal tarmoqlar ulangan',
        'Kadastr hujjatlari tayyor',
        'Qulay transport infratuzilmasi',
      ],
      images: [
        { url: primaryUrl, caption: 'Asosiy ko‘rinish', objectPosition: 'center center' },
        { url: PROPERTY_IMAGES.apartment, caption: 'Interyer namunasi', objectPosition: 'center center' },
        { url: PROPERTY_IMAGES.development, caption: 'Hudud manzarasi', objectPosition: 'center center' },
      ],
      agent: {
        name: sellerName.trim(),
        role: 'Mulk egasi / Vakil',
        phone: sellerPhone.trim(),
        email: 'taklif@estatepro.uz',
        experienceYears: 5,
      },
      featured: false,
      verified: true,
      createdAt: new Date().toISOString().slice(0, 10),
      isUserSubmitted: true,
    };

    addProperty(newProperty);
    navigate(`/property/${newProperty.id}`);
  };

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 pb-6 border-b border-[#E6E3DC]">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38]">
          Yangi e’lon joylashtirish
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#161618]">
          Ko‘chmas mulkingizni taqdim eting
        </h1>
        <p className="text-sm sm:text-base text-[#52525B]">
          Ma’lumotlarni to‘ldiring — e’loningiz darhol ESTATEPRO katalogi va interaktiv xaritada aks etadi.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-[#E6E3DC] p-6 sm:p-10 space-y-8">
        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {/* Section 1: Basic Info */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#161618]">
            01. Asosiy ma’lumotlar
          </h2>

          <div>
            <label className="block text-xs font-medium text-[#52525B] mb-1.5">
              E’lon sarlavhasi *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: Mirzo Ulug‘bek tumanidagi terassali 4 xonali penthaus"
              className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Mulk toifasi *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Bitim turi *
              </label>
              <select
                value={dealType}
                onChange={(e) => setDealType(e.target.value as DealType)}
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
              >
                <option value="Sotiladi">Sotiladi</option>
                <option value="Ijaraga">Ijaraga (oylik)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Narx (so‘mda) *
              </label>
              <input
                type="number"
                required
                min={1000000}
                value={priceUZS}
                onChange={(e) => setPriceUZS(e.target.value)}
                placeholder="Masalan: 2450000000"
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Location */}
        <div className="space-y-4 pt-6 border-t border-[#E6E3DC]">
          <h2 className="font-display text-2xl font-semibold text-[#161618]">
            02. Joylashuv
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Shahar *</label>
              <select
                value={city}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Tuman *</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
              >
                {availableDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Ko‘cha va uy raqami
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Masalan: Amir Temur ko‘chasi, 24"
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Technical Specs */}
        <div className="space-y-4 pt-6 border-t border-[#E6E3DC]">
          <h2 className="font-display text-2xl font-semibold text-[#161618]">
            03. Texnik parametrlar
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Maydon (m²) {category !== 'Yer uchastkalari' ? '*' : ''}
              </label>
              <input
                type="number"
                min={0}
                value={areaSqm}
                onChange={(e) => setAreaSqm(e.target.value)}
                placeholder="145"
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Yer maydoni (sotix)
              </label>
              <input
                type="number"
                min={0}
                value={landAreaSotix}
                onChange={(e) => setLandAreaSotix(e.target.value)}
                placeholder="Ixtiyoriy"
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Xonalar soni</label>
              <input
                type="number"
                min={0}
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Yotoqxonalar</label>
              <input
                type="number"
                min={0}
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Hammomlar</label>
              <input
                type="number"
                min={0}
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Qavat</label>
              <input
                type="number"
                min={1}
                value={floor}
                onChange={(e) => setFloor(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Jami qavatlar</label>
              <input
                type="number"
                min={1}
                value={totalFloors}
                onChange={(e) => setTotalFloors(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">Qurilgan yili</label>
              <input
                type="number"
                min={1990}
                max={2030}
                value={yearBuilt}
                onChange={(e) => setYearBuilt(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52525B] mb-1.5">Ta’mir holati</label>
            <select
              value={renovation}
              onChange={(e) => setRenovation(e.target.value as RenovationType)}
              className="w-full sm:w-64 h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
            >
              <option value="Mualliflik dizayni">Mualliflik dizayni</option>
              <option value="Yevrota’mir">Yevrota’mir</option>
              <option value="Oq suvoq">Oq suvoq</option>
              <option value="Qora suvoq">Qora suvoq</option>
              <option value="Tayyor biznes">Tayyor biznes</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#52525B] mb-1.5">
              Batafsil tavsif
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mulkning me’moriy afzalliklari, materiallari, atrofdagi infratuzilma haqida yozing..."
              className="w-full p-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
            />
          </div>
        </div>

        {/* Section 4: Photo Selection / Upload */}
        <div className="space-y-4 pt-6 border-t border-[#E6E3DC]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-[#161618]">
              04. Mulk surati
            </h2>
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-[#E6E3DC] bg-[#FAF9F6] text-xs font-medium text-[#161618] hover:border-[#B8924A] cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-[#B8924A]" />
              <span>Qurilmadan rasm yuklash</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          {uploadedPreview ? (
            <div className="flex items-center gap-4 p-3 bg-[#FAF9F6] border border-[#B8924A]">
              <img
                src={uploadedPreview}
                alt="Yuklangan mulk surati"
                className="w-28 h-20 object-cover"
              />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#161618]">
                  Shaxsiy rasm yuklandi
                </p>
                <button
                  type="button"
                  onClick={() => setUploadedPreview(null)}
                  className="text-xs text-[#9F7B38] hover:underline"
                >
                  Andozalardan birini tanlashga qaytish
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PHOTO_PRESETS.map((preset) => {
                const active = selectedPresetUrl === preset.url;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => setSelectedPresetUrl(preset.url)}
                    className={`relative aspect-[4/3] overflow-hidden border text-left transition-all ${
                      active
                        ? 'border-[#B8924A] ring-2 ring-[#B8924A]/30'
                        : 'border-[#E6E3DC] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-2.5 flex items-center justify-between">
                      <span className="text-xs font-medium text-white">{preset.label}</span>
                      {active && <CheckCircle2 className="w-4 h-4 text-[#D4B475]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 5: Seller Contact */}
        <div className="space-y-4 pt-6 border-t border-[#E6E3DC]">
          <h2 className="font-display text-2xl font-semibold text-[#161618]">
            05. Sotuvchi bilan aloqa
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Ismingiz *
              </label>
              <input
                type="text"
                required
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="Masalan: Rustam Xolmatov"
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Telefon raqamingiz *
              </label>
              <input
                type="tel"
                required
                value={sellerPhone}
                onChange={(e) => setSellerPhone(e.target.value)}
                placeholder="+998 90 123 45 67"
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E6E3DC] flex items-center justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#161618] hover:bg-[#2A2A2E] text-white text-sm font-semibold transition-colors"
          >
            E’lonni chop etish
          </button>
        </div>
      </form>
    </div>
  );
}
