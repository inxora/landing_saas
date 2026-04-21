import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2 pr-4">
            <a href="#" className="inline-block mb-6">
              <img src="/assets/inxora-logo.png" alt="INXORA" className="h-10 opacity-90" />
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              Plataforma B2B para centralizar la gestión de proveedores y compras industriales en Latinoamérica.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-[#171D4C] uppercase tracking-wider text-xs mb-6 font-mono">Producto</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Proveedores</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Órdenes de compra</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Contratos</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Pagos</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Riesgos</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">CRM</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-[#171D4C] uppercase tracking-wider text-xs mb-6 font-mono">Empresa</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Sobre nosotros</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Casos de éxito</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold text-[#171D4C] uppercase tracking-wider text-xs mb-6 font-mono">Recursos</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Centro de ayuda</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">API / Integraciones</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors">Changelog</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-[#D90E8C] transition-colors flex items-center gap-2">
                Estado del servicio <span className="w-2 h-2 rounded-full bg-[#1a7f4e]"></span>
              </a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-400 font-mono">
            © {new Date().getFullYear()} INXORA · Hecho en LATAM
          </div>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-gray-600 transition-colors">Términos</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Seguridad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
