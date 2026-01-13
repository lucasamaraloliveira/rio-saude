
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5521999999999', '_blank');
  };

  return (
    <div className="relative min-h-[95vh] md:h-screen flex items-center justify-center overflow-hidden pt-32 sm:pt-40 md:pt-48 bg-lona-suave">
      {/* Background with Slow Zoom */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000"
          alt="Clínica Rio Saúde"
          className="w-full h-full object-cover opacity-30 animate-slow-zoom"
          onLoad={(e) => (e.currentTarget.style.opacity = '0.3')}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-carvao-noir/40 via-transparent to-branco-puro"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 py-12 flex flex-col items-center">
        <div className="hero-reveal" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-aura-dourada text-sm sm:text-base md:text-lg font-semibold tracking-[0.4em] uppercase mb-6">
            O Padrão Ouro do Cuidado
          </h2>
        </div>

        <div className="hero-reveal" style={{ animationDelay: '0.4s' }}>
          <h1 className="text-carvao-noir text-4xl sm:text-5xl md:text-7xl font-serif font-bold mb-10 leading-tight">
            Sua saúde merece o <br className="hidden sm:block" />
            <span className="italic text-aura-dourada">luxo da excelência</span>.
          </h1>
        </div>

        {/* Parágrafo destacado com fundo sofisticado em tom de pérola */}
        <div className="hero-reveal w-full max-w-2xl flex justify-center" style={{ animationDelay: '0.6s' }}>
          <div className="relative mb-14 px-10 py-8 group">
            {/* Glassmorphism background - Warm Pearl base */}
            <div className="absolute inset-0 bg-branco-puro/60 backdrop-blur-xl rounded-2xl border border-detalhe-nude/30 shadow-2xl transition-all duration-500 group-hover:border-aura-dourada/30"></div>

            {/* Subtle top accent border */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-aura-dourada to-transparent opacity-50"></div>

            <p className="relative z-10 text-carvao-noir text-base sm:text-lg md:text-xl font-medium leading-relaxed italic">
              Bem-vindo ao centro médico mais exclusivo do Rio. Onde a precisão científica se encontra com o conforto inigualável de um hotel cinco estrelas.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 hero-reveal mb-20" style={{ animationDelay: '0.8s' }}>
          <button
            onClick={() => navigate('/unidades')}
            className="w-full sm:w-auto bg-aura-dourada text-branco-puro px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs sm:text-sm hover:brightness-110 transition-all duration-500 shadow-xl hover:-translate-y-1"
          >
            Nossas Clínicas
          </button>
          <button
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto bg-transparent border-2 border-carvao-noir text-carvao-noir px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-carvao-noir hover:text-branco-puro transition-all duration-500 hover:-translate-y-1"
          >
            Falar com Especialista
          </button>
        </div>

        {/* Descobrir - Positioned below buttons with refined style */}
        <div className="hidden sm:flex flex-col items-center gap-4 text-carvao-noir/40 hero-reveal" style={{ animationDelay: '1.2s' }}>
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Descobrir</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-aura-dourada to-transparent animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
