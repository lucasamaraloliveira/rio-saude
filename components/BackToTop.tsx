
import React from 'react';

interface BackToTopProps {
  show: boolean;
}

const BackToTop: React.FC<BackToTopProps> = ({ show }) => {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-20 right-6 sm:bottom-24 sm:right-8 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-carvao-noir text-aura-dourada shadow-2xl flex items-center justify-center transition-all duration-500 border border-aura-dourada/30 hover:bg-aura-dourada hover:text-carvao-noir
        ${show ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-50 pointer-events-none'}`}
    >
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path>
      </svg>
    </button>
  );
};

export default BackToTop;
