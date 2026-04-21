import React from 'react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-white relative overflow-hidden">
      {/* Background Aura */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-[#88D4E4]/5 to-transparent pointer-events-none"></div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.1em] uppercase border border-[#139ED4]/20 bg-[#139ED4]/5 px-3 py-1.5 rounded-full mb-6">
            02 · La plataforma
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171D4C] uppercase leading-[1.1] mb-6">
            Un sistema operativo para Compras.<br/> <em className="text-gray-400 font-medium not-italic">Diseñado para la industria.</em>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Seis módulos integrados que cubren todo el ciclo de vida del proveedor, con un CRM dedicado por cliente para tu relación comercial.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 auto-rows-[minmax(280px,auto)]">
          
          {/* Card 1: Registro (Large) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 border border-gray-100 bg-white rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#139ED4]/10 to-transparent rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="w-14 h-14 rounded-2xl bg-[#139ED4]/10 text-[#139ED4] flex items-center justify-center mb-6 border border-[#139ED4]/20">
              <span className="material-symbols-rounded text-3xl">assignment_ind</span>
            </div>
            <h4 className="text-2xl font-bold text-[#171D4C] mb-3">Registro y evaluación</h4>
            <p className="text-gray-500 leading-relaxed max-w-md">Alta digital con KYC, documentos, certificaciones y scoring automático basado en desempeño histórico.</p>
          </div>

          {/* Card 2: Órdenes (Small) */}
          <div className="col-span-1 lg:col-span-1 border border-gray-100 bg-white rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-[#171D4C]/5 text-[#171D4C] flex items-center justify-center mb-6 border border-[#171D4C]/10">
              <span className="material-symbols-rounded text-3xl">shopping_cart_checkout</span>
            </div>
            <h4 className="text-xl font-bold text-[#171D4C] mb-3">Órdenes de compra</h4>
            <p className="text-gray-500 leading-relaxed text-sm">Flujo completo de OC con aprobaciones, versionado, integración a ERP y trazabilidad hasta recepción.</p>
          </div>

          {/* Card 3: Contratos (Small) */}
          <div className="col-span-1 lg:col-span-1 border border-gray-100 bg-white rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-[#771A53]/5 text-[#771A53] flex items-center justify-center mb-6 border border-[#771A53]/10">
              <span className="material-symbols-rounded text-3xl">history_edu</span>
            </div>
            <h4 className="text-xl font-bold text-[#171D4C] mb-3">Contratos activos</h4>
            <p className="text-gray-500 leading-relaxed text-sm">Repositorio con alertas de vencimiento, cláusulas indexadas, SLAs monitoreados y renegociación guiada.</p>
          </div>

          {/* Card 4: Pagos (Large) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 border border-gray-100 bg-white rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-emerald-400/10 to-transparent rounded-full blur-3xl -mr-10 -mb-10 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 border border-emerald-100">
              <span className="material-symbols-rounded text-3xl">payments</span>
            </div>
            <h4 className="text-2xl font-bold text-[#171D4C] mb-3">Pagos y conciliación</h4>
            <p className="text-gray-500 leading-relaxed max-w-md">Matching de facturas contra OC y contrato, ciclo de aprobación y conciliación bancaria al cierre.</p>
          </div>

          {/* Card 5: Riesgos (Large) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 border border-[#D90E8C]/10 bg-white rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-[#D90E8C]/10 to-transparent rounded-full blur-3xl -ml-10 -mt-10 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="w-14 h-14 rounded-2xl bg-[#D90E8C]/10 text-[#D90E8C] flex items-center justify-center mb-6 border border-[#D90E8C]/20">
              <span className="material-symbols-rounded text-3xl">policy</span>
            </div>
            <h4 className="text-2xl font-bold text-[#171D4C] mb-3">Riesgos y compliance</h4>
            <p className="text-gray-500 leading-relaxed max-w-md">Radar de riesgo financiero, operativo y reputacional. Alertas tempranas y planes de mitigación.</p>
          </div>

          {/* Card 6: CRM (Small) */}
          <div className="col-span-1 lg:col-span-1 border border-gray-100 bg-[#171D4C] rounded-3xl p-8 sm:p-10 shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300 relative overflow-hidden group text-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#139ED4]/30 to-transparent rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-700"></div>
            <div className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center mb-6 border border-white/20">
              <span className="material-symbols-rounded text-3xl">hub</span>
            </div>
            <h4 className="text-xl font-bold text-white mb-3">CRM por cliente</h4>
            <p className="text-gray-300 leading-relaxed text-sm">Cada cliente tiene su propio espacio para gestionar la relación: contactos, actividades, pipeline.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
