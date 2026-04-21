import React from 'react';

const LogosSection: React.FC = () => {
  return (
    <section className="bg-white py-10 sm:py-16 border-b border-gray-100">
      <div className="container px-4 mx-auto">
        <div className="text-center font-mono text-[10px] sm:text-xs text-gray-400 uppercase tracking-[0.15em] mb-8">
          Equipos de compras que operan con INXORA
        </div>
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="placeholder-logo"><span className="mk"></span>METALCORP</div>
          <div className="placeholder-logo circle"><span className="mk"></span>Industrias&nbsp;B</div>
          <div className="placeholder-logo bar"><span className="mk"></span>VALTEC</div>
          <div className="placeholder-logo hidden sm:flex"><span className="mk"></span>NORDIKA</div>
          <div className="placeholder-logo circle hidden md:flex"><span className="mk"></span>PROMIND</div>
          <div className="placeholder-logo bar hidden lg:flex"><span className="mk"></span>TECNOSUR</div>
        </div>
      </div>
    </section>
  );
};

export default LogosSection;
