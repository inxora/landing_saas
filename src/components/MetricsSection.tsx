import React from 'react';

const MetricsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-white border-b border-gray-100">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.1em] uppercase border border-[#139ED4]/20 bg-[#139ED4]/5 px-3 py-1.5 rounded-full mb-6">
            04 · Resultados
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171D4C] uppercase leading-[1.1]">
            Lo que cambia cuando Compras <em className="text-[#139ED4] not-italic font-semibold">opera con INXORA.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          
          <div className="pt-8 sm:pt-0 sm:px-6 text-center lg:text-left flex flex-col justify-center">
            <div className="text-5xl sm:text-6xl font-extrabold tracking-tighter text-[#171D4C] mb-4">
              −42<sup className="text-3xl sm:text-4xl text-[#D90E8C]">%</sup>
            </div>
            <div className="text-lg font-bold text-[#171D4C] mb-2">Tiempo de ciclo de OC</div>
            <div className="text-sm text-gray-500 leading-relaxed">Desde la solicitud interna hasta la orden aprobada al proveedor.</div>
          </div>

          <div className="pt-8 sm:pt-0 sm:px-6 text-center lg:text-left flex flex-col justify-center">
            <div className="text-5xl sm:text-6xl font-extrabold tracking-tighter text-[#171D4C] mb-4">
              +3.2<sup className="text-3xl sm:text-4xl text-[#139ED4]">x</sup>
            </div>
            <div className="text-lg font-bold text-[#171D4C] mb-2">Proveedores evaluados</div>
            <div className="text-sm text-gray-500 leading-relaxed">Multiplica la cobertura de evaluación sin sumar headcount al equipo.</div>
          </div>

          <div className="pt-8 sm:pt-0 sm:px-6 text-center lg:text-left flex flex-col justify-center">
            <div className="text-5xl sm:text-6xl font-extrabold tracking-tighter text-[#171D4C] mb-4">
              100<sup className="text-3xl sm:text-4xl text-[#1a7f4e]">%</sup>
            </div>
            <div className="text-lg font-bold text-[#171D4C] mb-2">Trazabilidad auditable</div>
            <div className="text-sm text-gray-500 leading-relaxed">Cada OC, contrato y pago queda registrado con autoría y timestamp.</div>
          </div>

          <div className="pt-8 sm:pt-0 sm:px-6 text-center lg:text-left flex flex-col justify-center">
            <div className="text-5xl sm:text-6xl font-extrabold tracking-tighter text-[#171D4C] mb-4">
              30<sup className="text-3xl sm:text-4xl text-[#771A53]">d</sup>
            </div>
            <div className="text-lg font-bold text-[#171D4C] mb-2">Go-live promedio</div>
            <div className="text-sm text-gray-500 leading-relaxed">Con onboarding guiado, migración de datos y capacitación incluidas.</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
