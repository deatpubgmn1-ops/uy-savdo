import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';

export function Navbar() {
  const { favorites } = useMarketplace();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Bosh sahifa', end: true },
    { to: '/listings', label: 'Katalog' },
    { to: '/favorites', label: `Saralanganlar (${favorites.length})` },
    { to: '/about', label: 'Biz haqimizda' },
    { to: '/contact', label: 'Aloqa' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E6E3DC]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-2xl font-semibold tracking-[0.14em] text-[#161618] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] rounded-sm"
        >
          ESTATEPRO
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Asosiy navigatsiya">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A] rounded-sm ${
                  isActive
                    ? 'text-[#161618] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#B8924A]'
                    : 'text-[#52525B] hover:text-[#161618]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/submit"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#161618] hover:bg-[#2A2A2E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
          >
            Mulk qo‘shish
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#161618] hover:bg-[#F1EFEA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8924A]"
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E6E3DC] bg-[#FAF9F6] px-4 py-5 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-3 text-base font-medium transition-colors ${
                  isActive
                    ? 'text-[#161618] bg-[#F1EFEA]'
                    : 'text-[#52525B] hover:text-[#161618] hover:bg-[#F1EFEA]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-[#E6E3DC]">
            <Link
              to="/submit"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 text-sm font-medium text-white bg-[#161618] hover:bg-[#2A2A2E] transition-colors"
            >
              Mulk qo‘shish
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
