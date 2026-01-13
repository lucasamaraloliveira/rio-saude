
import React from 'react';

const Experience: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
        <div className="lg:w-1/3 order-2 lg:order-1 text-center lg:text-left">
          <h2 className="text-carvao-noir text-3xl sm:text-4xl font-serif font-bold mb-6">Uma Experiência de Hotel 5 Estrelas</h2>
          <p className="text-carvao-noir/70 mb-8 font-light leading-relaxed text-sm sm:text-base">
            Esqueça o ambiente frio dos hospitais. Na Rio Saúde, cada detalhe é desenhado para relaxar seus sentidos. Nossos ambientes são climatizados, silenciosos e oferecem concierge dedicado para sua jornada.
          </p>
          <ul className="space-y-4 text-left inline-block lg:block">
            {[
              'Suítes de recuperação privativas',
              'Gastronomia hospitalar gourmet',
              'Manobrista e estacionamento vip',
              'Atendimento bilíngue especializado'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-carvao-noir/80 font-medium text-sm">
                <span className="flex-shrink-0 w-5 h-5 bg-aura-dourada rounded-full flex items-center justify-center text-[10px] text-carvao-noir font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 order-1 lg:order-2">
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
            alt="Consultório de luxo" 
            className="w-full h-64 sm:h-80 object-cover rounded-tr-[50px] sm:rounded-tr-[100px] shadow-lg"
          />
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" 
            alt="Atendimento premium" 
            className="w-full h-64 sm:h-80 object-cover rounded-bl-[50px] sm:rounded-bl-[100px] shadow-lg mt-0 sm:mt-12"
          />
        </div>
      </div>
    </div>
  );
};

export default Experience;
