import React from 'react';

const CtaFinalSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#171D4C] relative overflow-hidden" id="cta">
      {/* Heavy Aura Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-[#D90E8C]/20 to-[#139ED4]/30 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container px-4 mx-auto relative z-10 text-center">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-white/70 px-4 py-1.5 border border-white/10 rounded-full bg-white/5 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#D90E8C] shadow-[0_0_8px_rgba(217,14,140,0.8)]"></span>
          Demo guiada · 30 minutos
        </div>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-[1.05] mb-6 max-w-4xl mx-auto text-balance">
            Deja de operar con Excel.<br />
            <em className="text-[#139ED4] not-italic font-semibold">Empieza a operar con INXORA.</em>
        </h2>
        
        <p className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto mb-10 text-balance">
          Agenda una demo con nuestro equipo. Te mostramos la plataforma con datos de tu industria y te damos un plan de implementación concreto.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#" className="w-full sm:w-auto px-8 py-4 bg-[#D90E8C] text-white font-bold rounded-xl border border-[#D90E8C] hover:bg-white hover:text-[#171D4C] hover:border-white transition-all shadow-lg shadow-[#D90E8C]/20 flex items-center justify-center gap-2 group">
            Solicitar demo
            <span className="material-symbols-rounded transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
          <a href="#" className="w-full sm:w-auto px-8 py-4 bg-transparent text-white font-bold rounded-xl border border-white/20 hover:border-white hover:bg-white/5 transition-all flex items-center justify-center">
            Descargar one-pager
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaFinalSection;
