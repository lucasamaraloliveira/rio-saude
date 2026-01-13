
import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Manifesto from '../components/Manifesto';
import Services from '../components/Services';
import Experience from '../components/Experience';

const Home: React.FC = () => {
    return (
        <main className="flex-grow">
            <section id="inicio">
                <Hero />
            </section>

            <section id="manifesto">
                <Manifesto />
            </section>

            <section id="sobre" className="py-20 bg-branco-puro reveal">
                <About />
            </section>

            <section id="servicos" className="py-20 bg-lona-suave reveal">
                <Services />
            </section>

            <section id="experiencia" className="py-20 bg-branco-puro reveal">
                <Experience />
            </section>
        </main>
    );
};

export default Home;
