
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div className="relative group order-2 md:order-1">
        <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full border-2 border-aura-dourada z-0 transition-all duration-500 hidden sm:block"></div>
        <img 
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
          alt="Médico de elite" 
          className="relative z-10 w-full h-[300px] sm:h-[450px] md:h-[500px] lg:h-[600px] object-cover shadow-xl transition-transform duration-700 md:group-hover:scale-[1.02] rounded-lg sm:rounded-none"
        />
      </div>
      
      <div className="order-1 md:order-2">
        <span className="text-aura-dourada font-bold tracking-widest uppercase text-[10px] sm:text-xs block mb-3 sm:mb-4">Nossa Filosofia</span>
        <h2 className="text-carvao-noir text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6 sm:mb-8 leading-snug">
          Onde o Dever Encontra o <br className="hidden sm:block"/><span className="italic">Bem-Estar Absoluto</span>.
        </h2>
        <div className="space-y-4 sm:space-y-6 text-carvao-noir/70 leading-relaxed text-base sm:text-lg font-light">
          <p>
            Na Rio Saúde, acreditamos que a medicina de luxo não deve ser apenas sobre exclusividade, mas sobre a entrega impecável de resultados. Cada detalhe, desde o aroma de nossas recepções até a precisão de nossos diagnósticos, é pensado para reafirmar nosso compromisso.
          </p>
          <p className="hidden sm:block">
            Nossa rede de clínicas atende a todos que buscam mais do que um tratamento; buscam um acolhimento digno. Unimos a sofisticação tecnológica ao calor humano de uma equipe que entende que cuidar é um dever sagrado.
          </p>
        </div>
        
        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-8">
          <div className="bg-lona-suave p-4 sm:bg-transparent sm:p-0 rounded-lg">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-carvao-noir mb-1 sm:mb-2">15+</div>
            <div className="text-[10px] uppercase tracking-widest text-aura-dourada font-bold">Unidades Premium</div>
          </div>
          <div className="bg-lona-suave p-4 sm:bg-transparent sm:p-0 rounded-lg">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-carvao-noir mb-1 sm:mb-2">200k+</div>
            <div className="text-[10px] uppercase tracking-widest text-aura-dourada font-bold">Vidas Transformadas</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
