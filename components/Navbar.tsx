
import React, { useState } from 'react';
import { NavItem } from '../types';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  isScrolled: boolean;
}

const navItems: NavItem[] = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Experiência', href: '/#experiencia' },
  { label: 'Contato', href: '/#contato' },
  { label: 'Unidades', href: '/unidades' },
];

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    if (href.startsWith('/#') && location.pathname === '/') {
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-4 sm:px-6 py-4 flex items-center justify-between
          ${isScrolled
            ? 'bg-branco-puro/90 backdrop-blur-md shadow-2xl translate-y-2 mx-2 sm:mx-10 rounded-full py-2 sm:py-3 border border-detalhe-nude/20'
            : 'bg-transparent py-4 sm:py-6'}`}
      >
        <div className="flex items-center gap-2">
          <Link to="/" className={`text-xl sm:text-2xl font-serif font-bold tracking-tighter transition-colors duration-500
            ${isScrolled ? 'text-carvao-noir' : 'text-carvao-noir'}`}>
            RIO <span className="text-aura-dourada">SAÚDE</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navItems.map((item) => (
            <li key={item.label}>
              {item.href.startsWith('/#') ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (location.pathname === '/') {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }
                  }}
                  className={`text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:text-aura-dourada
                    ${isScrolled ? 'text-carvao-noir' : 'text-carvao-noir'}`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  to={item.href}
                  className={`text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:text-aura-dourada
                    ${isScrolled ? 'text-carvao-noir' : 'text-carvao-noir'}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.open('https://wa.me/5521999999999', '_blank')}
            className={`hidden sm:block px-6 py-2.5 rounded-full transition-all duration-500 text-[10px] font-bold uppercase tracking-widest
            ${isScrolled
                ? 'bg-aura-dourada text-branco-puro hover:shadow-lg hover:scale-105'
                : 'bg-carvao-noir text-branco-puro hover:bg-aura-dourada hover:shadow-lg'}`}
          >
            Agendar
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-full transition-colors ${isScrolled ? 'text-carvao-noir' : 'text-carvao-noir'}`}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[45] bg-branco-puro transition-all duration-700 lg:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-10 px-6 text-center">
          <div className="text-3xl font-serif font-bold text-carvao-noir mb-4">RIO <span className="text-aura-dourada">SAÚDE</span></div>
          {navItems.map((item) => (
            item.href.startsWith('/#') ? (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleNavClick(item.href);
                  } else {
                    setIsMenuOpen(false);
                  }
                }}
                className="text-2xl font-serif text-carvao-noir hover:text-aura-dourada transition-colors tracking-wide"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif text-carvao-noir hover:text-aura-dourada transition-colors tracking-wide"
              >
                {item.label}
              </Link>
            )
          ))}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              window.open('https://wa.me/5521999999999', '_blank');
            }}
            className="mt-8 bg-aura-dourada text-branco-puro px-12 py-5 rounded-full font-bold uppercase tracking-widest text-sm shadow-xl"
          >
            Agendar Agora
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
