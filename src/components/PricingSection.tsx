import React from 'react';

const PricingSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-[#F9FAFB] border-b border-gray-100" id="precios">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.1em] uppercase border border-[#139ED4]/20 bg-[#139ED4]/5 px-3 py-1.5 rounded-full mb-6">
            05 · Precios
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#171D4C] uppercase leading-[1.2] mb-6">
            Planes pensados para cada <em className="text-[#D90E8C] not-italic font-semibold">tamaño de operación.</em>
          </h2>
          <p className="text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Tres niveles que escalan con tu equipo. Cobramos un fee mensual + una pequeña comisión por compra gestionada a través de INXORA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 max-w-6xl mx-auto items-center">
          
          {/* Starter Plan */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 flex flex-col h-full relative">
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-4">PLAN 1 · STARTER</div>
            <h3 className="text-xl font-bold text-[#171D4C] mb-2">Starter</h3>
            <div className="text-3xl font-extrabold text-[#171D4C] mb-4">
              USD 199 <span className="text-xs font-normal text-gray-500">/ mes</span>
            </div>
            <p className="text-sm text-gray-500 mb-8 min-h-[40px]">Para empresas pequeñas / contratistas</p>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> hasta 5 usuarios</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> gestión de proveedores (básico)</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> registro de compras</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> comparador simple</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> sourcing asistido (manual INXORA)</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> dashboard básico</li>
            </ul>
            
            <div className="font-mono text-[10px] text-gray-400 mb-6 text-center tracking-wide font-bold">Comisión: 10% – 15% por compra gestionada</div>
            <a href="#cta" className="block w-full py-4 px-6 text-center rounded-xl bg-white text-[#171D4C] border border-[#171D4C]/20 hover:border-[#171D4C] hover:bg-gray-50 font-bold transition-all mt-auto">Solicitar demo</a>
          </div>

          {/* Growth Plan (Featured) */}
          <div className="bg-[#171D4C] border border-[#171D4C] rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/20 flex flex-col h-full relative transform md:-translate-y-4">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#D90E8C]/30 to-transparent rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D90E8C] text-white font-bold text-xs uppercase tracking-wider py-1 px-4 rounded-full shadow-lg">Más popular</div>

            <div className="font-mono text-[10px] text-[#139ED4] uppercase tracking-widest mb-4">PLAN 2 · GROWTH</div>
            <h3 className="text-xl font-bold text-white mb-2">Growth</h3>
            <div className="text-3xl font-extrabold text-white mb-4">
              USD 399 – 599 <span className="text-xs font-normal text-gray-400">/ mes</span>
            </div>
            <p className="text-sm text-gray-300 mb-8 min-h-[40px]">Tu plan core (target principal)</p>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> hasta 15 usuarios</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> base de proveedores + scoring</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> historial de precios</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> comparador inteligente</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> sourcing automático (IA + red INXORA)</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> dashboard avanzado</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> KPIs de compras</li>
              <li className="flex items-start gap-3 text-sm text-gray-200"><span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span> alertas de ahorro</li>
            </ul>
            
            <div className="font-mono text-[10px] text-gray-400 mb-6 text-center tracking-wide font-bold">Comisión: 8% – 12%</div>
            <a href="#cta" className="block w-full py-4 px-6 text-center rounded-xl bg-[#D90E8C] text-white border border-[#D90E8C] hover:bg-white hover:text-[#171D4C] hover:border-white font-bold transition-all mt-auto shadow-lg shadow-[#D90E8C]/30 relative z-10">Solicitar demo</a>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 flex flex-col h-full relative">
            <div className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-4">PLAN 3 · ENTERPRISE</div>
            <h3 className="text-xl font-bold text-[#171D4C] mb-2">Enterprise</h3>
            <div className="text-3xl font-extrabold text-[#171D4C] mb-4">
              USD 800 – 1,500+ <span className="text-xs font-normal text-gray-500">/ mes</span>
            </div>
            <p className="text-sm text-gray-500 mb-8 min-h-[40px]">Para empresas como Colsubsidio</p>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> usuarios ilimitados</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> multi-área / multi-sede</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> workflows de aprobación</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> integración con ERP</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> analítica avanzada</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> benchmarking de mercado</li>
              <li className="flex items-start gap-3 text-sm text-gray-600"><span className="material-symbols-rounded text-gray-400 text-lg">check</span> account manager dedicado</li>
            </ul>
            
            <div className="font-mono text-[10px] text-gray-400 mb-6 text-center tracking-wide font-bold">Comisión: 5% – 10% (negociable)</div>
            <a href="#cta" className="block w-full py-4 px-6 text-center rounded-xl bg-white text-[#171D4C] border border-[#171D4C]/20 hover:border-[#171D4C] hover:bg-gray-50 font-bold transition-all mt-auto">Hablar con ventas</a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PricingSection;
