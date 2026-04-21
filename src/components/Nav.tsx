import React from 'react';

const Nav: React.FC = () => {
  return (
    <nav className="top">
      <div className="container inner">
        <a href="#" className="logo">
          <img src="/assets/inxora-logo.png" alt="INXORA" />
        </a>
        <ul>
          <li><a href="#producto">Producto</a></li>
          <li><a href="#como">Cómo funciona</a></li>
          <li><a href="#precios">Precios</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <div className="cta-wrap">
          <a href="#" className="btn btn-ghost">Iniciar sesión</a>
          <a href="#cta" className="btn btn-primary">Solicitar demo</a>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
