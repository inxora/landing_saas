import React from 'react';

const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-[#F9FAFB] border-b border-gray-100 relative overflow-hidden" id="como">
      {/* Background Aura */}
      <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-[#139ED4]/5 to-transparent pointer-events-none"></div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.1em] uppercase border border-[#139ED4]/20 bg-[#139ED4]/5 px-3 py-1.5 rounded-full mb-6">
            03 · Cómo funciona
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171D4C] uppercase leading-[1.1] mb-6">
            En 4 pasos, tu área de compras <em className="text-[#139ED4] not-italic font-semibold">queda centralizada.</em>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Implementación guiada por un Customer Success dedicado. La mayoría de clientes está operando en menos de 30 días.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-gray-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            
            {/* Step 1 */}
            <div className="bg-[#F9FAFB] lg:bg-transparent text-center px-2">
              <div className="relative mx-auto w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-white border-2 border-[#171D4C] rounded-2xl shadow-xl shadow-black/5 rotate-3 transition-transform hover:rotate-6"></div>
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-[#171D4C]">
                  <span className="material-symbols-rounded text-4xl">upload_file</span>
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#D90E8C] text-white flex items-center justify-center font-mono text-xs font-bold border-2 border-[#F9FAFB] lg:border-white shadow-sm">
                  01
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#171D4C] mb-3">Importas tus proveedores</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Subes tu base desde Excel, ERP o conectas vía API. Nosotros normalizamos y deduplicamos.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#F9FAFB] lg:bg-transparent text-center px-2">
              <div className="relative mx-auto w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-white border-2 border-[#139ED4] rounded-2xl shadow-xl shadow-black/5 -rotate-3 transition-transform hover:-rotate-6"></div>
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-[#139ED4]">
                  <span className="material-symbols-rounded text-4xl">fact_check</span>
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#171D4C] text-white flex items-center justify-center font-mono text-xs font-bold border-2 border-[#F9FAFB] lg:border-white shadow-sm">
                  02
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#171D4C] mb-3">Activas la evaluación</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Defines criterios de scoring y los proveedores completan su perfil digital de forma autónoma.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#F9FAFB] lg:bg-transparent text-center px-2">
              <div className="relative mx-auto w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-white border-2 border-[#771A53] rounded-2xl shadow-xl shadow-black/5 rotate-3 transition-transform hover:rotate-6"></div>
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-[#771A53]">
                  <span className="material-symbols-rounded text-4xl">shopping_bag</span>
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#139ED4] text-white flex items-center justify-center font-mono text-xs font-bold border-2 border-[#F9FAFB] lg:border-white shadow-sm">
                  03
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#171D4C] mb-3">Operas las compras</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Emites órdenes, apruebas contratos y ejecutas pagos. Todo queda trazado y auditable.</p>
            </div>

            {/* Step 4 */}
            <div className="bg-[#F9FAFB] lg:bg-transparent text-center px-2">
              <div className="relative mx-auto w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-white border-2 border-[#D90E8C] rounded-2xl shadow-xl shadow-black/5 -rotate-3 transition-transform hover:-rotate-6"></div>
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-[#D90E8C]">
                  <span className="material-symbols-rounded text-4xl">monitoring</span>
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#771A53] text-white flex items-center justify-center font-mono text-xs font-bold border-2 border-[#F9FAFB] lg:border-white shadow-sm">
                  04
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#171D4C] mb-3">Mides y optimizas</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Reportes ejecutivos, alertas de riesgo y un CRM para fortalecer a tus mejores aliados.</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
