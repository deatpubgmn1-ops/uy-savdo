import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/properties';

export function Footer() {
  return (
    <footer className="bg-[#161618] text-[#FAF9F6] border-t border-[#262629]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-[0.14em] text-white inline-block"
            >
              ESTATEPRO
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A1AA] max-w-xs">
              O‘zbekistondagi saralangan me’moriy ko‘chmas mulk platformasi. Turar-joy, tijorat va investitsiya loyihalarida shaffof hamkorlik.
            </p>
            <p className="text-xs text-[#B8924A] tracking-wide">
              Toshkent · Samarqand · Buxoro · Farg‘ona
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Bo‘limlar</h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              <li>
                <Link to="/listings" className="hover:text-[#D4B475] transition-colors">
                  Barcha mulklar katalogi
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-[#D4B475] transition-colors">
                  Saralangan mulklar
                </Link>
              </li>
              <li>
                <Link to="/submit" className="hover:text-[#D4B475] transition-colors">
                  Mulk e’lonini joylashtirish
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D4B475] transition-colors">
                  Kompaniya haqida
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D4B475] transition-colors">
                  Maslahatchi bilan bog‘lanish
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Toifalar</h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/listings?category=${encodeURIComponent(cat)}`}
                    className="hover:text-[#D4B475] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Bosh ofis</h3>
            <div className="space-y-2.5 text-sm text-[#A1A1AA]">
              <p>Toshkent sh., Shayxontohur tumani, Islom Karimov shoh ko‘chasi, 45</p>
              <p className="tabular-nums text-white">+998 71 200 45 00</p>
              <p>info@estatepro.uz</p>
              <p className="text-xs text-[#71717A] pt-1">
                Dushanba – Shanba: 09:00 – 20:00
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} ESTATEPRO. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-[#A1A1AA] transition-colors">
              Kadastr tekshiruvi standarti
            </Link>
            <Link to="/contact" className="hover:text-[#A1A1AA] transition-colors">
              Maxfiylik siyosati
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
