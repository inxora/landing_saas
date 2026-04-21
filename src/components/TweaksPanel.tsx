import React, { useState, useEffect } from 'react';

const TWEAK_DEFAULTS = {
  primaryColor: '#771A53'
};

const swatches = [
  { color: '#139ED4', title: 'Azul INXORA' },
  { color: '#171D4C', title: 'Azul oscuro' },
  { color: '#88D4E4', title: 'Celeste' },
  { color: '#771A53', title: 'Vino' },
  { color: '#D90E8C', title: 'Fucsia' }
];

const TweaksPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [primaryColor, setPrimaryColor] = useState(TWEAK_DEFAULTS.primaryColor);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', primaryColor);
    document.documentElement.style.setProperty('--brand-blue', primaryColor);
  }, [primaryColor]);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') {
        setIsOpen(true);
      } else if (e.data.type === '__deactivate_edit_mode') {
        setIsOpen(false);
      }
    };

    window.addEventListener('message', handleMessage);
    
    // Announce availability
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleColorChange = (color: string) => {
    setPrimaryColor(color);
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { primaryColor: color } }, '*');
    }
  };

  return (
    <div className={`tweaks-panel ${isOpen ? 'open' : ''}`} id="tweaks">
      <h6>Tweaks</h6>
      <div className="tw-row">
        <label>Color primario</label>
      </div>
      <div className="tw-swatches" id="swatches">
        {swatches.map((swatch) => (
          <button
            key={swatch.color}
            className={`tw-sw ${primaryColor.toLowerCase() === swatch.color.toLowerCase() ? 'active' : ''}`}
            data-color={swatch.color}
            title={swatch.title}
            onClick={() => handleColorChange(swatch.color)}
          >
            <i style={{ background: swatch.color }}></i>
          </button>
        ))}
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--muted)', marginTop: '12px', letterSpacing: '0.04em' }}>
        Paleta oficial INXORA · activa los tweaks con el toggle superior.
      </div>
    </div>
  );
};

export default TweaksPanel;
