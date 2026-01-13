
import React, { useEffect } from 'react';

const PrivacyPolicy: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 px-6 bg-branco-puro min-h-screen">
            <div className="container mx-auto max-w-4xl">
                <span className="text-aura-dourada font-bold tracking-widest uppercase text-xs block mb-4 text-center">Jurídico</span>
                <h1 className="text-carvao-noir text-4xl sm:text-5xl font-serif font-bold mb-12 text-center">Política de Privacidade</h1>

                <div className="prose prose-gold max-w-none text-carvao-noir/80 space-y-8 font-light leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">1. Compromisso com a Confidencialidade</h2>
                        <p>
                            Na Rio Saúde, a privacidade de nossos pacientes é tratada com a mesma excelência que nossos procedimentos médicos. Esta política descreve como coletamos, protegemos e utilizamos suas informações pessoais em conformidade com a LGPD (Lei Geral de Proteção de Dados).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">2. Coleta de Informações</h2>
                        <p>
                            Coletamos apenas as informações estritamente necessárias para a prestação de nossos serviços de saúde de elite, incluindo:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-4">
                            <li>Dados de identificação (nome, CPF, contato);</li>
                            <li>Histórico clínico e informações de saúde (dados sensíveis);</li>
                            <li>Preferências de atendimento e concierge.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">3. Segurança dos Dados</h2>
                        <p>
                            Utilizamos tecnologias de criptografia de nível militar e protocolos de segurança rigorosos para garantir que seus dados permaneçam inacessíveis a terceiros não autorizados. O acesso às informações é restrito apenas ao corpo clínico e equipe de suporte operacional necessária.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif font-bold text-carvao-noir mb-4 italic">4. Seus Direitos</h2>
                        <p>
                            Como titular dos dados, você possui o direito de solicitar a qualquer momento o acesso, correção ou exclusão de suas informações de nossa base de dados, salvo nos casos previstos por obrigações legais de retenção de prontuários médicos.
                        </p>
                    </section>

                    <div className="pt-12 border-t border-aura-dourada/20 text-center text-sm italic">
                        Última atualização: Julho de 2024.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
