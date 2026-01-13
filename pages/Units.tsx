
import React, { useEffect } from 'react';

const units = [
    {
        name: 'Unidade Atlântica (Central)',
        address: 'Av. Atlântica, 1000 - Copacabana',
        city: 'Rio de Janeiro - RJ',
        image: '/images/units/atlantica.png',
        description: 'Nossa unidade flagship localizada de frente para o mar, oferecendo o que há de mais moderno em diagnóstico por imagem.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Atlântica,+1000+-+Copacabana,+Rio+de+Janeiro+-+RJ'
    },
    {
        name: 'Unidade Diamond Barra',
        address: 'Av. das Américas, 5000 - Barra da Tijuca',
        city: 'Rio de Janeiro - RJ',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop',
        description: 'Especializada em longevidade e medicina preventiva, com um spa médico integrado exclusivo para nossos pacientes.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+das+Américas,+5000+-+Barra+da+Tijuca,+Rio+de+Janeiro+-+RJ'
    },
    {
        name: 'Unidade Platina Leblon',
        address: 'Av. Delfim Moreira, 200 - Leblon',
        city: 'Rio de Janeiro - RJ',
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop',
        description: 'Focada em dermatologia estética e odontologia de luxo, com tecnologia laser exclusiva no Brasil.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Av.+Delfim+Moreira,+200+-+Leblon,+Rio+de+Janeiro+-+RJ'
    },
    {
        name: 'Unidade Ipanema Boutique',
        address: 'Rua Garcia d\'Avila, 50 - Ipanema',
        city: 'Rio de Janeiro - RJ',
        image: '/images/units/ipanema.png',
        description: 'Atendimento boutique para check-ups executivos e consultas especializadas em um ambiente intimista.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+Garcia+dAvila,+50+-+Ipanema,+Rio+de+Janeiro+-+RJ'
    }
];

const Units: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 px-6 bg-lona-suave min-h-screen">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <span className="text-aura-dourada font-bold tracking-widest uppercase text-xs block mb-4 border-b-2 border-aura-dourada/20 w-fit mx-auto pb-1">Rede de Excelência</span>
                    <h1 className="text-carvao-noir text-4xl sm:text-5xl lg:text-5xl font-serif font-bold mb-6">Nossas Unidades</h1>
                    <p className="text-carvao-noir/60 max-w-2xl mx-auto font-light leading-relaxed">
                        Presentes nos endereços mais prestigiosos do Rio de Janeiro, nossas unidades foram projetadas para oferecer não apenas cuidado médico, mas uma experiência sensorial completa.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
                    {units.map((unit, index) => (
                        <div key={index} className="group overflow-hidden bg-branco-puro shadow-xl rounded-lg hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-aura-dourada/5">
                            <div className="relative h-64 sm:h-72 overflow-hidden bg-lona-suave">
                                <img
                                    src={unit.image}
                                    alt={unit.name}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        // Reliable fallback to a known high-availability clinic image
                                        target.src = 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-carvao-noir/80 via-transparent to-transparent opacity-60"></div>
                                <div className="absolute bottom-6 left-6 text-branco-puro">
                                    <h2 className="text-2xl font-serif font-bold tracking-tight">{unit.name}</h2>
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <p className="text-carvao-noir/70 mb-8 font-light leading-relaxed flex-grow">{unit.description}</p>
                                <div className="space-y-4 text-sm border-t border-aura-dourada/10 pt-6">
                                    <div className="flex items-start gap-3 text-carvao-noir/60 group-hover:text-carvao-noir transition-colors">
                                        <span className="text-aura-dourada mt-0.5">📍</span>
                                        <span className="font-medium tracking-tight">{unit.address}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-carvao-noir/40">
                                        <span className="text-aura-dourada/50">🏙️</span>
                                        <span className="text-[10px] uppercase tracking-widest font-bold">{unit.city}</span>
                                    </div>
                                </div>
                                <a
                                    href={unit.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-8 w-full py-4 bg-transparent border-2 border-aura-dourada text-aura-dourada font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-aura-dourada hover:text-branco-puro transition-all duration-500 text-center rounded-sm"
                                >
                                    Ver no Google Maps
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 p-8 sm:p-16 bg-carvao-noir text-branco-puro rounded-2xl text-center relative overflow-hidden flex flex-col items-center">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-aura-dourada/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-aura-dourada/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

                    <h3 className="text-3xl sm:text-4xl font-serif font-bold mb-6 text-aura-dourada relative z-10">Atendimento Global</h3>
                    <p className="text-branco-puro/60 max-w-2xl mx-auto mb-12 font-light leading-relaxed relative z-10">
                        Além de nossas unidades físicas, oferecemos suporte concierge para pacientes em trânsito e parcerias com os melhores centros médicos internacionais. Nossa excelência ultrapassa fronteiras.
                    </p>
                    <a
                        href="https://wa.me/5521999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-12 py-5 bg-aura-dourada text-branco-puro font-bold uppercase tracking-[0.3em] text-[11px] rounded-full hover:shadow-[0_10px_30px_rgba(56,163,148,0.4)] hover:-translate-y-1 transition-all relative z-10 group"
                    >
                        Falar com Concierge <span className="inline-block group-hover:translate-x-2 transition-transform">&rarr;</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Units;
