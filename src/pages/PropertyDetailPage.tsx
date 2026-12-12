import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Heart,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Share2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArchitecturalFloorplan } from '../components/ArchitecturalFloorplan';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyMap } from '../components/PropertyMap';
import { useMarketplace } from '../context/MarketplaceContext';
import { formatArea, formatPricePerSqm, formatUZS } from '../utils/format';

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { properties, getPropertyById, isFavorite, toggleFavorite, addInquiry } =
    useMarketplace();

  const property = id ? getPropertyById(id) : undefined;
  const [activeMediaTab, setActiveMediaTab] = useState<'photos' | 'floorplan'>('photos');
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  // Contact Seller Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);

  // Mortgage / Installment Calculator State
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [years, setYears] = useState(10);

  const similarProperties = useMemo(() => {
    if (!property) return [];
    return properties
      .filter((p) => p.id !== property.id && p.category === property.category)
      .slice(0, 3);
  }, [properties, property]);

  if (!property) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#161618]">
          Mulk topilmadi
        </h1>
        <p className="text-sm text-[#52525B]">
          Ushbu e’lon o‘chirilgan yoki manzili o‘zgargan bo‘lishi mumkin.
        </p>
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#161618] text-white text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Katalogga qaytish</span>
        </Link>
      </div>
    );
  }

  const fav = isFavorite(property.id);
  const currentPhoto = property.images[activePhotoIndex] ?? property.images[0];

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (name.trim().length < 2) {
      setFormError('Iltimos, to‘liq ismingizni kiriting.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Iltimos, amaldagi telefon raqamingizni kiriting.');
      return;
    }

    const receipt = addInquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message:
        message.trim() ||
        `${property.title} (${property.id}) obyektini ko‘rish va batafsil ma’lumot olishni xohlayman.`,
    });

    setSubmittedReceipt(receipt.id);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  // Monthly payment calculation (18% annual benchmark rate)
  const principal = property.priceUZS * (1 - downPaymentPct / 100);
  const monthlyRate = 0.18 / 12;
  const totalMonths = years * 12;
  const monthlyPayment =
    totalMonths > 0
      ? Math.round(
          (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : 0;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E6E3DC]">
        <div className="flex items-center gap-2 text-xs text-[#71717A]">
          <Link to="/" className="hover:text-[#161618] transition-colors">
            Bosh sahifa
          </Link>
          <span>/</span>
          <Link to="/listings" className="hover:text-[#161618] transition-colors">
            Katalog
          </Link>
          <span>/</span>
          <Link
            to={`/listings?category=${encodeURIComponent(property.category)}`}
            className="hover:text-[#161618] transition-colors"
          >
            {property.category}
          </Link>
          <span>/</span>
          <span className="text-[#161618] font-medium">{property.id}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#E6E3DC] bg-white text-xs font-medium text-[#161618] hover:border-[#B8924A] transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-[#9F7B38]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Havola nusxalandi' : 'Ulashish'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 border text-xs font-medium transition-colors ${
              fav
                ? 'bg-[#161618] text-white border-[#161618]'
                : 'bg-white text-[#161618] border-[#E6E3DC] hover:border-[#B8924A]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-[#D4B475] text-[#D4B475]' : ''}`} />
            <span>{fav ? 'Saralanganlarda' : 'Saralash'}</span>
          </button>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left 8 Columns: Gallery, Specs, Description, Map */}
        <div className="lg:col-span-8 space-y-10">
          {/* Media Tabs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex bg-[#F1EFEA] p-1">
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('photos')}
                  className={`px-4 py-1.5 text-xs font-medium transition-colors ${
                    activeMediaTab === 'photos'
                      ? 'bg-white text-[#161618] shadow-sm'
                      : 'text-[#52525B] hover:text-[#161618]'
                  }`}
                >
                  Fotosuratlar ({property.images.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMediaTab('floorplan')}
                  className={`px-4 py-1.5 text-xs font-medium transition-colors ${
                    activeMediaTab === 'floorplan'
                      ? 'bg-white text-[#161618] shadow-sm'
                      : 'text-[#52525B] hover:text-[#161618]'
                  }`}
                >
                  Me’moriy chizma
                </button>
              </div>
              <span className="text-xs text-[#71717A] tabular-nums">
                Kadastr tasdiqlangan · {property.yearBuilt}-yil
              </span>
            </div>

            {activeMediaTab === 'photos' ? (
              <div className="space-y-3">
                <div className="relative aspect-[16/10] bg-[#F1EFEA] border border-[#E6E3DC] overflow-hidden">
                  <img
                    src={currentPhoto?.url}
                    alt={`${property.title} — ${currentPhoto?.caption}`}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: currentPhoto?.objectPosition }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-[#161618]/85 backdrop-blur-sm text-white px-3.5 py-1.5 text-xs">
                    {currentPhoto?.caption}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {property.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative aspect-[16/10] overflow-hidden border transition-all ${
                        activePhotoIndex === idx
                          ? 'border-[#B8924A] ring-2 ring-[#B8924A]/30'
                          : 'border-[#E6E3DC] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.caption}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: img.objectPosition }}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ArchitecturalFloorplan property={property} />
            )}
          </div>

          {/* Primary Header & Key Metrics */}
          <div className="bg-white border border-[#E6E3DC] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E6E3DC]">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#9F7B38] font-medium">
                  <span>{property.category}</span>
                  <span>·</span>
                  <span>{property.dealType}</span>
                  <span>·</span>
                  <span>{property.renovation}</span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#161618] text-balance">
                  {property.title}
                </h1>
                <p className="flex items-center gap-1.5 text-sm text-[#52525B]">
                  <MapPin className="w-4 h-4 text-[#B8924A] shrink-0" />
                  <span>
                    {property.city}, {property.district}, {property.address}
                  </span>
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <p className="text-2xl sm:text-3xl font-semibold text-[#161618] tabular-nums">
                  {formatUZS(property.priceUZS, property.dealType)}
                </p>
                {property.areaSqm > 0 && property.dealType === 'Sotiladi' && (
                  <p className="text-xs text-[#71717A] tabular-nums mt-1">
                    {formatPricePerSqm(property.priceUZS, property.areaSqm)}
                  </p>
                )}
              </div>
            </div>

            {/* 5-Cell Key Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="p-3.5 bg-[#FAF9F6] border border-[#E6E3DC]">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A]">
                  <Maximize2 className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Maydon</span>
                </div>
                <p className="text-sm font-semibold text-[#161618] tabular-nums mt-1">
                  {formatArea(property.areaSqm, property.landAreaSotix)}
                </p>
              </div>

              <div className="p-3.5 bg-[#FAF9F6] border border-[#E6E3DC]">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A]">
                  <Building2 className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Xonalar</span>
                </div>
                <p className="text-sm font-semibold text-[#161618] tabular-nums mt-1">
                  {property.rooms > 0 ? `${property.rooms} xona` : 'Erkin reja'}
                </p>
              </div>

              <div className="p-3.5 bg-[#FAF9F6] border border-[#E6E3DC]">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A]">
                  <BedDouble className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Yotoqxona</span>
                </div>
                <p className="text-sm font-semibold text-[#161618] tabular-nums mt-1">
                  {property.bedrooms > 0 ? `${property.bedrooms} ta` : '—'}
                </p>
              </div>

              <div className="p-3.5 bg-[#FAF9F6] border border-[#E6E3DC]">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A]">
                  <Bath className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Hammom</span>
                </div>
                <p className="text-sm font-semibold text-[#161618] tabular-nums mt-1">
                  {property.bathrooms > 0 ? `${property.bathrooms} ta` : '—'}
                </p>
              </div>

              <div className="p-3.5 bg-[#FAF9F6] border border-[#E6E3DC]">
                <div className="flex items-center gap-1.5 text-xs text-[#71717A]">
                  <Layers className="w-3.5 h-3.5 text-[#B8924A]" />
                  <span>Qavat</span>
                </div>
                <p className="text-sm font-semibold text-[#161618] tabular-nums mt-1">
                  {property.floor} / {property.totalFloors}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3 pt-2">
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                Mulk tavsifi
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3F3F46]">
                {property.description}
              </p>
            </div>

            {/* Specifications Table */}
            <div className="space-y-4 pt-4 border-t border-[#E6E3DC]">
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                Texnik ko‘rsatkichlar
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {property.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 py-2.5 border-b border-[#F1EFEA] text-sm"
                  >
                    <span className="text-[#71717A]">{spec.label}</span>
                    <span className="font-medium text-[#161618] text-right tabular-nums">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-4 pt-4 border-t border-[#E6E3DC]">
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                Qulayliklar va infratuzilma
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-[#3F3F46]">
                    <CheckCircle2 className="w-4 h-4 text-[#B8924A] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Location Map */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                Xaritadagi joylashuvi
              </h2>
              <span className="text-xs text-[#71717A] font-mono tabular-nums">
                {property.lat}, {property.lng}
              </span>
            </div>
            <PropertyMap properties={[property]} selectedId={property.id} heightClass="h-[380px]" />
          </div>
        </div>

        {/* Right 4 Columns: Sticky Contact Seller + Payment Calculator */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E6E3DC] p-6 space-y-6">
            <div className="pb-5 border-b border-[#E6E3DC] space-y-1">
              <p className="text-xs font-medium text-[#9F7B38]">Mas’ul maslahatchi</p>
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                {property.agent.name}
              </h2>
              <p className="text-xs text-[#52525B]">
                {property.agent.role} · {property.agent.experienceYears} yillik tajriba
              </p>

              <div className="pt-3 flex flex-col gap-2 text-sm">
                <a
                  href={`tel:${property.agent.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-medium text-[#161618] hover:text-[#9F7B38] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#B8924A]" />
                  <span>{property.agent.phone}</span>
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="inline-flex items-center gap-2 text-[#52525B] hover:text-[#161618]"
                >
                  <Mail className="w-4 h-4 text-[#B8924A]" />
                  <span>{property.agent.email}</span>
                </a>
              </div>
            </div>

            {submittedReceipt ? (
              <div className="bg-[#FAF9F6] border border-[#B8924A]/50 p-5 space-y-3">
                <div className="flex items-center gap-2 text-[#161618] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#B8924A]" />
                  <span>So‘rovingiz muvaffaqiyatli yuborildi</span>
                </div>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  Murojaat raqami: <strong className="text-[#161618] font-mono">{submittedReceipt}</strong>. Maslahatchimiz {property.agent.name} 15 daqiqa ichida siz bilan bog‘lanadi.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedReceipt(null)}
                  className="text-xs font-semibold text-[#9F7B38] hover:underline"
                >
                  Yana xabar yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <h3 className="text-sm font-semibold text-[#161618]">
                  Ko‘rishga yozilish yoki sotuvchi bilan bog‘lanish
                </h3>

                {formError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                    {formError}
                  </p>
                )}

                <div>
                  <label className="block text-xs text-[#52525B] mb-1">Ismingiz *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Azizbek Alimov"
                    className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#52525B] mb-1">Telefon raqamingiz *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#52525B] mb-1">Elektron pochta</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sizning@pochta.uz"
                    className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#52525B] mb-1">Xabar</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mulkni ko‘rish vaqti yoki qo‘shimcha savollaringiz..."
                    className="w-full p-3 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-11 bg-[#161618] hover:bg-[#2A2A2E] text-white text-sm font-medium transition-colors"
                >
                  So‘rov yuborish
                </button>
              </form>
            )}
          </div>

          {property.dealType === 'Sotiladi' && (
            <div className="bg-[#FAF9F6] border border-[#E6E3DC] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#B8924A]" />
                <h3 className="text-sm font-semibold text-[#161618]">
                  Taxminiy to‘lov kalkulyatori
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#52525B]">Boshlang‘ich to‘lov</span>
                    <span className="font-semibold text-[#161618] tabular-nums">
                      {downPaymentPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={70}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="w-full accent-[#B8924A]"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#52525B]">Muddat</span>
                    <span className="font-semibold text-[#161618] tabular-nums">
                      {years} yil
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={20}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-[#B8924A]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E3DC]">
                <p className="text-xs text-[#71717A]">Taxminiy oylik to‘lov (yillik 18%)</p>
                <p className="text-lg font-semibold text-[#161618] tabular-nums mt-0.5">
                  {formatUZS(monthlyPayment)} / oy
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <section className="pt-8 border-t border-[#E6E3DC] space-y-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-3xl font-semibold text-[#161618]">
              O‘xshash takliflar
            </h2>
            <Link
              to={`/listings?category=${encodeURIComponent(property.category)}`}
              className="text-xs font-semibold text-[#9F7B38] hover:underline"
            >
              Barchasini ko‘rish
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {similarProperties.map((sim) => (
              <PropertyCard key={sim.id} property={sim} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
