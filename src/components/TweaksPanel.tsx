import React, { useState, useEffect } from 'react';

const TWEAK_DEFAULTS = {
  primaryColor: '#771A53'
};

const swatches = [
  { color: '#171D4C', title: 'Navy SaaS' },
  { color: '#771A53', title: 'Vino' },
  { color: '#5c1538', title: 'Vino profundo' },
  { color: '#9d8494', title: 'Malva' },
  { color: '#2a2442', title: 'Índigo' },
];

const TweaksPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [primaryColor, setPrimaryColor] = useState(TWEAK_DEFAULTS.primaryColor);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', primaryColor);
    document.documentElement.style.setProperty('--brand-wine', primaryColor);
    document.documentElement.style.setProperty('--brand-fuchsia', primaryColor);
    document.documentElement.style.setProperty('--risk', primaryColor);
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
        Acento SaaS (vino por defecto) · no altera el navy estructural.
      </div>
    </div>
  );
};

export default TweaksPanel;
