
import React from 'react';

const Manifesto: React.FC = () => {
  return (
    <div className="relative py-32 overflow-hidden bg-carvao-noir">
      {/* Subtle Background Texture Effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      </div>
      
      {/* Glowing accent - Teal glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-aura-dourada/10 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center reveal">
          <span className="text-aura-dourada font-bold tracking-[0.5em] uppercase text-xs mb-10 block">Nosso Compromisso</span>
          
          <div className="relative inline-block">
            <svg className="absolute -top-16 -left-12 w-24 h-24 text-aura-dourada/10" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L20.017 3C21.1216 3 22.017 3.89543 22.017 5V19C22.017 20.1046 21.1216 21 20.017 21H14.017ZM2.01697 21L2.01697 18C2.01697 16.8954 2.9124 16 4.01697 16H7.01697C7.56925 16 8.01697 15.5523 8.01697 15V9C8.01697 8.44772 7.56925 8 7.01697 8H4.01697C2.9124 8 2.01697 7.10457 2.01697 6V3L8.01697 3C9.12154 3 10.017 3.89543 10.017 5V19C10.017 20.1046 9.12154 21 8.01697 21H2.01697Z" />
            </svg>
            
            <h2 className="text-branco-puro text-3xl md:text-5xl lg:text-6xl font-serif font-bold italic leading-tight px-4 relative z-10">
              "Cada atendimento é a garantia de que nosso dever está sendo cumprido com <span className="text-aura-dourada not-italic">integridade, sofisticação</span> e o mais alto padrão médico."
            </h2>
          </div>
          
          <div className="mt-16 flex items-center justify-center gap-6 reveal" style={{ animationDelay: '0.4s' }}>
            <div className="h-[1px] w-16 bg-aura-dourada/20"></div>
            <p className="text-detalhe-nude font-serif tracking-[0.2em] uppercase text-xs sm:text-sm">Diretoria Rio Saúde Network</p>
            <div className="h-[1px] w-16 bg-aura-dourada/20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manifesto;
