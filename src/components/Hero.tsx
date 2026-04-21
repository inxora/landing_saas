import React from 'react';
import DashboardMockup from './DashboardMockup';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container hero-center px-4">
        <span className="eyebrow"><span className="dot"></span>SaaS B2B · Gestión de proveedores industriales</span>
        <h1>Control total sobre tus proveedores.<br /><em>Sin Excels, sin riesgos ocultos.</em></h1>
        <p className="hero-sub px-2">INXORA es el CRM diseñado para equipos de compras industriales. Centraliza evaluaciones, contratos y pagos en un solo panel. Recupera la trazabilidad de tu cadena de suministro hoy.</p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-8 w-full max-w-md mx-auto sm:max-w-none">
          <a href="#cta" className="btn btn-lg bg-[#171D4C] text-white border-[#171D4C] hover:bg-[#D90E8C] hover:border-[#D90E8C] transition-all w-full sm:w-auto justify-center shadow-lg shadow-black/5">
            Agendar Demo <span className="material-symbols-rounded text-[20px] ml-1">arrow_forward</span>
          </a>
          <a href="#producto" className="btn btn-ghost btn-lg text-[#171D4C] border-[#171D4C]/20 hover:border-[#171D4C] hover:bg-[#171D4C]/5 transition-all w-full sm:w-auto justify-center">
            <span className="material-symbols-rounded text-[20px] mr-1.5">play_circle</span> Ver cómo funciona
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 font-mono text-[11px] sm:text-xs text-gray-500 uppercase tracking-wide">
          <span className="flex items-center gap-1.5"><span className="material-symbols-rounded text-[#1a7f4e] text-[16px]">check_circle</span> Implementación en 30 días</span>
          <span className="flex items-center gap-1.5"><span className="material-symbols-rounded text-[#1a7f4e] text-[16px]">check_circle</span> Soporte en español</span>
          <span className="flex items-center gap-1.5"><span className="material-symbols-rounded text-[#1a7f4e] text-[16px]">check_circle</span> Compliance 100%</span>
        </div>
      </div>

      <DashboardMockup />
    </section>
  );
};

export default Hero;
