
import React, { useState } from 'react';
import { Service } from '../types';

const services: (Service & { fullDescription: string })[] = [
  {
    id: 1,
    title: 'Check-up Executivo',
    description: 'Avaliação completa com os mais avançados exames de imagem e laboratoriais em um único dia.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 21.48V22',
    fullDescription: 'O Check-up Executivo da Rio Saúde é desenhado para a elite que não pode desperdiçar tempo. Em um único dia, realizamos uma bateria completa de exames de alta complexidade, incluindo Ressonância Magnética 3.0 Tesla, Tomografia Computadorizada de feixe cônico e análises genômicas avançadas. Tudo acompanhado por um serviço de concierge e salas de repouso privativas.'
  },
  {
    id: 2,
    title: 'Dermatologia Estética',
    description: 'Tratamentos de ponta para rejuvenescimento e cuidados com a pele com tecnologia laser exclusiva.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    fullDescription: 'Nossa área de dermatologia une a ciência dermatológica ao senso estético artístico. Utilizamos tecnologias como o laser Fotona 4D, Ulthera e bioestimuladores de última geração. Nossos especialistas criam protocolos personalizados de rejuvenescimento natural, focando na saúde e na beleza atemporal da pele.'
  },
  {
    id: 3,
    title: 'Longevidade Saudável',
    description: 'Programas personalizados de nutrição, medicina integrativa e otimização hormonal.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    fullDescription: 'Não focamos apenas em tratar doenças, mas em otimizar a vida. Através de medicina de precisão, nutrogênica e modulação hormonal bioidêntica, ajudamos nossos pacientes a atingirem seu pico de performance física e cognitiva em qualquer idade. É o futuro da medicina focado na extensão da juventude biológica.'
  },
  {
    id: 4,
    title: 'Odontologia de Luxo',
    description: 'Reabilitação oral completa e lentes de contato dentais aplicadas por mestres da estética.',
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    fullDescription: 'O sorriso Rio Saúde é um ícone de sofisticação. Nossa clínica odontológica utiliza escaneamento intraoral 3D e impressão de lentes de contato cerâmicas extremamente finas e resistentes. Cada dente é esculpido digitalmente para harmonizar com a face do paciente, entregando um resultado natural e deslumbrante.'
  }
];

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<(typeof services[0]) | null>(null);

  const closeModal = () => setSelectedService(null);

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-12 sm:mb-16">
        <span className="text-aura-dourada font-bold tracking-widest uppercase text-[10px] sm:text-xs block mb-4">Especialidades</span>
        <h2 className="text-carvao-noir text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">Excelência em cada área</h2>
        <div className="w-16 sm:w-24 h-1 bg-aura-dourada mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="group bg-branco-puro p-6 sm:p-8 border border-transparent hover:border-aura-dourada transition-all duration-500 md:hover:-translate-y-2 shadow-sm hover:shadow-2xl"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-lona-suave rounded-full flex items-center justify-center mb-6 group-hover:bg-aura-dourada transition-colors duration-500">
              <svg className="w-6 h-6 sm:w-8 h-8 text-aura-dourada group-hover:text-branco-puro" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={service.icon}></path>
              </svg>
            </div>
            <h3 className="text-carvao-noir text-lg sm:text-xl font-bold mb-4 font-serif">{service.title}</h3>
            <p className="text-carvao-noir/60 text-sm sm:text-base font-light leading-relaxed">
              {service.description}
            </p>
            <button
              onClick={() => setSelectedService(service)}
              className="mt-6 text-xs sm:text-sm font-bold uppercase tracking-widest text-aura-dourada flex items-center gap-2 group-hover:gap-4 transition-all"
            >
              Saiba Mais <span>&rarr;</span>
            </button>
          </div>
        ))}
      </div>

      {/* Luxury Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-carvao-noir/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-branco-puro w-full max-w-2xl rounded-lg shadow-2xl relative overflow-hidden border border-aura-dourada/20">
            <div className="h-2 bg-aura-dourada w-full"></div>
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-carvao-noir/40 hover:text-aura-dourada transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <div className="p-8 sm:p-12">
              <span className="text-aura-dourada font-bold tracking-widest uppercase text-[10px] block mb-4">Especialidade VIP</span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-carvao-noir mb-6">{selectedService.title}</h3>
              <p className="text-carvao-noir/70 leading-relaxed font-light text-lg mb-8">
                {selectedService.fullDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-grow bg-aura-dourada text-branco-puro py-4 px-8 rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-lg transition-all">
                  Solicitar Agendamento
                </button>
                <button
                  onClick={closeModal}
                  className="flex-grow py-4 px-8 border border-carvao-noir/10 text-carvao-noir/60 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-lona-suave transition-all"
                >
                  Voltar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
