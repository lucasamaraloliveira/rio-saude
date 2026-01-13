
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
        </svg>
      )
    }
  ];

  const location = useLocation();

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#') && location.pathname === '/') {
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer id="contato" className="bg-carvao-noir text-branco-puro py-16 sm:py-24 px-6 border-t border-aura-dourada/10">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 mb-16">
        <div className="col-span-1 sm:col-span-2">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-branco-puro mb-6">RIO <span className="text-aura-dourada">SAÚDE</span></h2>
          <p className="text-branco-puro/60 max-w-md leading-relaxed font-light mb-8 text-sm sm:text-base">
            Elevando o padrão de cuidados médicos no Brasil através da união entre sofisticação, tecnologia e um profundo senso de dever. Cada paciente é nossa maior prioridade.
          </p>
          <div className="flex gap-4">
            {socialLinks.map(social => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                className="w-10 h-10 border border-branco-puro/10 flex items-center justify-center rounded-full hover:bg-aura-dourada hover:text-branco-puro hover:border-aura-dourada transition-all duration-300 text-branco-puro/60"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-detalhe-nude font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-8">Navegação</h4>
          <ul className="space-y-4 text-branco-puro/50 text-sm">
            <li>
              <Link
                to="/#inicio"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleNavClick('/#inicio');
                  }
                }}
                className="hover:text-aura-dourada transition-colors"
              >
                Início
              </Link>
            </li>
            <li>
              <Link
                to="/#sobre"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleNavClick('/#sobre');
                  }
                }}
                className="hover:text-aura-dourada transition-colors"
              >
                Nossa Filosofia
              </Link>
            </li>
            <li>
              <Link
                to="/#servicos"
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleNavClick('/#servicos');
                  }
                }}
                className="hover:text-aura-dourada transition-colors"
              >
                Especialidades VIP
              </Link>
            </li>
            <li><Link to="/unidades" className="hover:text-aura-dourada transition-colors">Nossas Unidades</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-detalhe-nude font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs mb-8">Unidade Central</h4>
          <ul className="space-y-6 text-branco-puro/50 text-xs sm:text-sm">
            <li className="flex items-start gap-3">
              <span className="text-aura-dourada flex-shrink-0">📍</span>
              Av. Atlântica, 1000 - Copacabana<br />Rio de Janeiro - RJ
            </li>
            <li className="flex items-center gap-3">
              <span className="text-aura-dourada flex-shrink-0">📞</span>
              0800 746 7283
            </li>
            <li className="flex items-center gap-3">
              <span className="text-aura-dourada flex-shrink-0">✉️</span>
              concierge@riosaude.com
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto pt-10 border-t border-branco-puro/5 flex flex-col lg:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] text-branco-puro/30 font-medium text-center">
        <p className="mb-4 lg:mb-0">© 2024 Rio Saúde Network. Todos os direitos reservados.</p>
        <div className="flex gap-8">
          <Link to="/politica-de-privacidade" className="hover:text-aura-dourada">Privacidade</Link>
          <Link to="/termos-e-condicoes" className="hover:text-aura-dourada">Termos VIP</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
