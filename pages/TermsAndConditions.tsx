
import React, { useEffect } from 'react';

const TermsAndConditions: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 px-6 bg-branco-puro min-h-screen">
            <div className="container mx-auto max-w-4xl">
                <span className="text-aura-dourada font-bold tracking-widest uppercase text-xs block mb-4 text-center">Governança</span>
                <h1 className="text-carvao-noir text-4xl sm:text-5xl font-serif font-bold mb-12 text-center">Termos e Condições</h1>

                <div className="prose prose-gold max-w-none text-carvao-noir/80 space-y-8 font-light leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">1. Aceitação dos Termos</h2>
                        <p>
                            Ao utilizar os serviços e instalações da Rio Saúde Network, o paciente e seus acompanhantes concordam em aderir aos nossos padrões de conduta e protocolos operacionais, desenhados para garantir a segurança e o conforto de todos.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">2. Serviços Premium e Concierge</h2>
                        <p>
                            Nossos serviços são prestados mediante agendamento prévio. O serviço de concierge está disponível para auxiliar em todas as necessidades logísticas e de conforto, estando sujeito à disponibilidade e termos específicos de cada unidade.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">3. Cancelamentos e Reagendamentos</h2>
                        <p>
                            Devido à alta exclusividade de nossa agenda e corpo clínico, pedimos que cancelamentos ou reagendamentos sejam comunicados com no mínimo 24 horas de antecedência.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">4. Propriedade Intelectual</h2>
                        <p>
                            Todo o conteúdo, marcas e materiais visuais presentes em nossas unidades e plataformas digitais são de propriedade exclusiva da Rio Saúde Network, sendo proibida qualquer reprodução sem autorização prévia.
                        </p>
                    </section>

                    <div className="pt-12 border-t border-aura-dourada/20 text-center text-sm italic">
                        Para dúvidas adicionais, entre em contato com nossa central de governança.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
