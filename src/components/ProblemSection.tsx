import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-[#F9FAFB] border-b border-gray-100" id="producto">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.1em] uppercase border border-[#139ED4]/20 bg-[#139ED4]/5 px-3 py-1.5 rounded-full mb-6">
            01 · El problema
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171D4C] uppercase leading-[1.1] mb-6">
            Tu equipo de compras opera a ciegas.<br/> <em className="text-[#D90E8C] not-italic font-semibold">Y eso tiene un costo.</em>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Hojas de cálculo desperdigadas, documentos en correos, proveedores sin evaluación formal. Cuando un pedido se frena, nadie sabe dónde.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <div className="w-full lg:w-1/2 relative">
            {/* Aura Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D90E8C]/10 to-[#88D4E4]/20 blur-3xl rounded-full scale-90 -z-10"></div>
            
            <div className="relative border border-gray-100 bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl shadow-black/5 aspect-[4/3] w-full">
              <span className="absolute top-4 left-6 font-mono text-[10px] text-gray-400 tracking-widest uppercase">
                Antes de INXORA — datos fragmentados
              </span>
              <div className="absolute inset-10 sm:inset-12 mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="border border-gray-100 bg-gray-50 rounded-lg p-3 font-mono text-[9px] sm:text-[10px] text-gray-500 relative overflow-hidden flex flex-col justify-end">
                  <span className="material-symbols-rounded text-gray-300 absolute top-2 right-2">table_chart</span>
                  xlsx<br />proveedores_v14
                </div>
                <div className="border border-red-100 bg-red-50 rounded-lg p-3 font-mono text-[9px] sm:text-[10px] text-red-500 relative overflow-hidden flex flex-col justify-end shadow-sm">
                  <span className="material-symbols-rounded text-red-300 absolute top-2 right-2">mail</span>
                  email<br />asunto: "urgente"
                </div>
                <div className="border border-gray-100 bg-gray-50 rounded-lg p-3 font-mono text-[9px] sm:text-[10px] text-gray-500 relative overflow-hidden flex flex-col justify-end hidden sm:flex">
                  <span className="material-symbols-rounded text-gray-300 absolute top-2 right-2">picture_as_pdf</span>
                  pdf<br />contrato_2024
                </div>
                <div className="border border-amber-100 bg-amber-50 rounded-lg p-3 font-mono text-[9px] sm:text-[10px] text-amber-600 relative overflow-hidden flex flex-col justify-end shadow-sm">
                  <span className="material-symbols-rounded text-amber-300 absolute top-2 right-2">sync_problem</span>
                  erp<br />sin sincronizar
                </div>
                <div className="border border-gray-100 bg-gray-50 rounded-lg p-3 font-mono text-[9px] sm:text-[10px] text-gray-500 relative overflow-hidden flex flex-col justify-end hidden sm:flex">
                  <span className="material-symbols-rounded text-gray-300 absolute top-2 right-2">chat</span>
                  chat<br />whatsapp prov.
                </div>
                <div className="border border-red-100 bg-red-50 rounded-lg p-3 font-mono text-[9px] sm:text-[10px] text-red-500 relative overflow-hidden flex flex-col justify-end shadow-sm">
                  <span className="material-symbols-rounded text-red-300 absolute top-2 right-2">warning</span>
                  ?<br />sin trazabilidad
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <ul className="space-y-6 sm:space-y-8">
              <li className="flex gap-4 sm:gap-6">
                <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center border border-red-100">
                  <span className="material-symbols-rounded text-red-500 text-xl">visibility_off</span>
                </div>
                <div>
                  <strong className="block text-lg font-bold text-[#171D4C] mb-1.5 tracking-tight">Cero visibilidad sobre tus proveedores</strong>
                  <p className="text-sm sm:text-base text-gray-500 leading-relaxed">No sabes quién cumple, quién incumple, ni quién representa un riesgo para tu cadena de suministro.</p>
                </div>
              </li>
              <li className="flex gap-4 sm:gap-6">
                <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center border border-amber-100">
                  <span className="material-symbols-rounded text-amber-500 text-xl">receipt_long</span>
                </div>
                <div>
                  <strong className="block text-lg font-bold text-[#171D4C] mb-1.5 tracking-tight">Órdenes de compra sin control</strong>
                  <p className="text-sm sm:text-base text-gray-500 leading-relaxed">Cada OC vive en un correo distinto. No hay estado claro, ni alertas, ni historial auditable.</p>
                </div>
              </li>
              <li className="flex gap-4 sm:gap-6">
                <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                  <span className="material-symbols-rounded text-gray-500 text-xl">sync_disabled</span>
                </div>
                <div>
                  <strong className="block text-lg font-bold text-[#171D4C] mb-1.5 tracking-tight">Contratos y pagos desalineados</strong>
                  <p className="text-sm sm:text-base text-gray-500 leading-relaxed">Finanzas aprueba facturas que Compras no pudo validar. Los términos quedan en un PDF olvidado.</p>
                </div>
              </li>
              <li className="flex gap-4 sm:gap-6">
                <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center border border-red-100">
                  <span className="material-symbols-rounded text-red-500 text-xl">crisis_alert</span>
                </div>
                <div>
                  <strong className="block text-lg font-bold text-[#171D4C] mb-1.5 tracking-tight">Riesgos que aparecen tarde</strong>
                  <p className="text-sm sm:text-base text-gray-500 leading-relaxed">Te enteras de que un proveedor crítico tiene problemas cuando ya detuvo tu línea de producción.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
