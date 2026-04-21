import React, { useState } from 'react';

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "¿Cuánto tarda la implementación?",
      a: "Entre 2 y 4 semanas para Business, y hasta 8 semanas para Enterprise con múltiples razones sociales. Incluye migración de datos, configuración de flujos de aprobación y capacitación del equipo."
    },
    {
      q: "¿Se integra con mi ERP actual?",
      a: "Sí. Tenemos conectores nativos con los ERPs más usados en LATAM industrial (SAP, Oracle, Dynamics, Odoo, Softland, Siesa). Para sistemas propietarios trabajamos vía API REST o archivos planos."
    },
    {
      q: "¿Qué pasa con la información sensible de mis proveedores?",
      a: "Cumplimos con ISO 27001 y estándares locales de protección de datos. Tus datos viven en instancia dedicada con cifrado en reposo y en tránsito, y puedes activar residencia regional en México, Colombia, Perú o Chile."
    },
    {
      q: "¿Necesito que mis proveedores también usen INXORA?",
      a: "Tus proveedores acceden a un portal gratuito donde completan su perfil, suben documentos y responden a tus evaluaciones. No les cobramos nada, y pueden usarlo con múltiples compradores."
    },
    {
      q: "¿Manejan operaciones en varias monedas y países?",
      a: "Sí, trabajamos con múltiples monedas, regímenes tributarios de LATAM (RUC, RFC, NIT, RUT) y soportamos operaciones multi-entidad desde el plan Business en adelante."
    },
    {
      q: "¿Qué tipo de soporte ofrecen?",
      a: "Todos los planes incluyen soporte en español. Starter: email (SLA 24h). Growth: email + chat (SLA 8h). Enterprise: Customer Success dedicado, soporte 24/7 y SLA 99.9% contractual."
    }
  ];

  return (
    <section className="py-20 sm:py-32 bg-white border-b border-gray-100" id="faq">
      <div className="container px-4 mx-auto max-w-4xl">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.1em] uppercase border border-[#139ED4]/20 bg-[#139ED4]/5 px-3 py-1.5 rounded-full mb-6">
            06 · Preguntas
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#171D4C] uppercase leading-[1.1]">
            Lo que equipos de compras <em className="text-gray-400 font-medium not-italic">suelen preguntarnos.</em>
          </h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                openIndex === index ? 'border-[#139ED4] bg-white shadow-lg shadow-[#139ED4]/5' : 'border-gray-200 bg-[#F9FAFB] hover:border-gray-300 hover:bg-white'
              }`}
            >
              <button 
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span className={`font-bold text-lg transition-colors duration-300 ${openIndex === index ? 'text-[#171D4C]' : 'text-gray-700'}`}>
                  {faq.q}
                </span>
                <span className={`material-symbols-rounded transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#139ED4]' : 'text-gray-400'}`}>
                  keyboard_arrow_down
                </span>
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 py-0 opacity-0'
                }`}
              >
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
