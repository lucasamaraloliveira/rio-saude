
import React from 'react';

const WhatsAppFAB: React.FC = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5521999999999', '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-40 flex items-center gap-2 sm:gap-3 bg-white p-2 sm:pr-6 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-lona-suave hover:shadow-2xl md:hover:scale-105 transition-all duration-300 group"
    >
      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(37,211,102,0.3)] group-hover:scale-110 transition-transform duration-300">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91c0-2.65-1.03-5.14-2.9-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18l-3.12.82l.83-3.04l-.2-.31a8.21 8.21 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.24-8.24c2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c-.02 4.54-3.72 8.23-8.22 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81c-.23-.08-.39-.12-.56.12c-.17.25-.64.81-.78.97c-.14.17-.29.19-.54.06c-.25-.12-1.05-.39-1.99-1.23c-.74-.66-1.23-1.47-1.38-1.72c-.14-.25-.02-.38.11-.51c.11-.11.25-.29.37-.43s.17-.25.25-.41c.08-.17.04-.31-.02-.43c-.06-.12-.56-1.34-.76-1.84c-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31c-.22.25-.85.83-.85 2.02s.87 2.33.99 2.49c.12.17 1.71 2.61 4.15 3.67c.58.25 1.03.4 1.39.52c.58.18 1.11.16 1.53.1c.47-.07 1.47-.6 1.67-1.18c.21-.58.21-1.07.14-1.18s-.22-.16-.47-.28" />
        </svg>
      </div>
      <div className="text-left pr-2 sm:pr-0">
        <div className="text-[8px] sm:text-[10px] text-carvao-noir/40 font-bold uppercase tracking-tighter">Atendimento 24h</div>
        <div className="text-xs sm:text-sm font-bold text-carvao-noir leading-none">WhatsApp</div>
      </div>
    </button >
  );
};

export default WhatsAppFAB;
