
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import WhatsAppFAB from './WhatsAppFAB';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
    children: React.ReactNode;
    isScrolled: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, isScrolled }) => {
    return (
        <div className="min-h-screen flex flex-col relative overflow-x-hidden selection:bg-aura-dourada selection:text-branco-puro">
            <Navbar isScrolled={isScrolled} />
            {children}
            <Footer />
            <BackToTop show={isScrolled} />
            <WhatsAppFAB />
        </div>
    );
};

export default Layout;
