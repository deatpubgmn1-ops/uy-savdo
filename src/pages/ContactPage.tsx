import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';

const OFFICES = [
  {
    city: 'Toshkent — Bosh ofis',
    address: 'Shayxontohur tumani, Islom Karimov shoh ko‘chasi, 45',
    phone: '+998 71 200 45 00',
    hours: 'Du – Sha: 09:00 – 20:00',
  },
  {
    city: 'Samarqand filiali',
    address: 'Universitet xiyoboni, 18-uy, 2-qavat',
    phone: '+998 66 233 18 00',
    hours: 'Du – Sha: 09:30 – 19:00',
  },
  {
    city: 'Buxoro vakolatxonasi',
    address: 'Somoniylar ko‘chasi, 12-uy',
    phone: '+998 65 224 10 90',
    hours: 'Du – Ju: 09:30 – 18:30',
  },
];

export function ContactPage() {
  const { addInquiry } = useMarketplace();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Mulk sotib olish');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Iltimos, ismingizni kiriting.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Iltimos, to‘g‘ri telefon raqamini kiriting.');
      return;
    }

    const res = addInquiry({
      propertyId: 'UMUMIY',
      propertyTitle: topic,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim() || `${topic} bo‘yicha shaxsiy konsultatsiya so‘rovi.`,
    });

    setSubmittedId(res.id);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-12">
      <div className="max-w-2xl space-y-3 pb-6 border-b border-[#E6E3DC]">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9F7B38]">
          Aloqa markazi
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#161618]">
          Mutaxassis bilan bog‘laning
        </h1>
        <p className="text-base text-[#52525B]">
          Mulk xarid qilish, sotish, ijaraga berish yoki investitsiya loyihalarini muhokama qilish uchun murojaat qiling.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          {OFFICES.map((office) => (
            <div key={office.city} className="bg-white border border-[#E6E3DC] p-6 space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                {office.city}
              </h2>
              <div className="space-y-2 text-sm text-[#52525B]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B8924A] shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#B8924A] shrink-0" />
                  <span>{office.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#B8924A] shrink-0" />
                  <span>{office.hours}</span>
                </p>
              </div>
            </div>
          ))}

          <div className="bg-[#161618] text-white p-6 space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#D4B475]">
              <Mail className="w-4 h-4" />
              <span>Korporativ murojaatlar</span>
            </div>
            <p className="text-base font-medium">info@estatepro.uz</p>
            <p className="text-xs text-[#A1A1AA]">
              Developerlar va yirik tijorat hamkorligi bo‘yicha takliflar uchun.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E6E3DC] p-6 sm:p-8">
          {submittedId ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#B8924A] mx-auto" />
              <h2 className="font-display text-3xl font-semibold text-[#161618]">
                Murojaatingiz qabul qilindi
              </h2>
              <p className="text-sm text-[#52525B] max-w-md mx-auto">
                Ro‘yxatga olish raqami: <strong className="font-mono text-[#161618]">{submittedId}</strong>. Shaxsiy maslahatchimiz tez orada siz bilan bog‘lanadi.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedId(null)}
                className="px-5 py-2.5 bg-[#161618] text-white text-sm font-medium"
              >
                Yangi xabar yuborish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#161618]">
                Konsultatsiya so‘rovi
              </h2>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#52525B] mb-1.5">Ism va familiyangiz *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Jahongir Qodirov"
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#52525B] mb-1.5">Telefon raqamingiz *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 000 00 00"
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm tabular-nums focus:outline-none focus:border-[#B8924A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#52525B] mb-1.5">Elektron pochta</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ism@kompaniya.uz"
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#52525B] mb-1.5">Murojaat mavzusi</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                  >
                    <option value="Mulk sotib olish">Mulk sotib olish</option>
                    <option value="Mulkni baholash va sotish">Mulkni baholash va sotish</option>
                    <option value="Tijorat ijarasi">Tijorat ijarasi</option>
                    <option value="Investitsiya maslahati">Investitsiya maslahati</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#52525B] mb-1.5">Xabar matni</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Talablaringiz, budjet yoki qiziqtirgan hudud haqida yozing..."
                  className="w-full p-3.5 bg-[#FAF9F6] border border-[#E6E3DC] text-sm focus:outline-none focus:border-[#B8924A]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3 bg-[#161618] hover:bg-[#2A2A2E] text-white text-sm font-medium transition-colors"
              >
                Xabarni yuborish
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
