import React, { useLayoutEffect, useRef, useState } from 'react';

/** Ancho de referencia del mockup (mismo max-width que desktop) para escalar sin recortar layout. */
const DASH_DESIGN_WIDTH_PX = 1160;

const DashboardMockup: React.FC = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [viewportHeightPx, setViewportHeightPx] = useState<number | null>(null);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || typeof ResizeObserver === 'undefined') return;

    const update = () => {
      const w = viewport.clientWidth;
      const nextScale = Math.min(1, w / DASH_DESIGN_WIDTH_PX);
      setScale(nextScale);

      const inner = innerRef.current;
      if (inner) {
        const h = inner.offsetHeight;
        setViewportHeightPx(Math.ceil(h * nextScale));
      }
    };

    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(viewport);
    const inner = innerRef.current;
    if (inner) ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="container dash-wrap">
      <div
        ref={viewportRef}
        className="dash-scale-viewport"
        style={viewportHeightPx != null ? { height: viewportHeightPx } : undefined}
      >
        <div
          ref={innerRef}
          className="dash-scale-inner"
          style={{
            width: DASH_DESIGN_WIDTH_PX,
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
          }}
        >
          <div className="dash-frame dash-frame--scaled">
            <div className="dash-bar">
              <div className="circles"><i></i><i></i><i></i></div>
              <div className="dash-url">app.inxora.com/proveedores</div>
              <div style={{ width: '54px' }}></div>
            </div>
            <div className="dash-body">
              <aside className="side">
            <div className="side-label">Operación</div>
            <div className="side-item"><span className="ic"></span>Dashboard</div>
            <div className="side-item active"><span className="ic"></span>Proveedores <span className="count">248</span></div>
            <div className="side-item"><span className="ic"></span>Productos <span className="count">1.2k</span></div>
            <div className="side-item"><span className="ic"></span>Cotizaciones <span className="count">32</span></div>
            <div className="side-item"><span className="ic"></span>WhatsApp</div>
            <div style={{ height: '18px' }}></div>
            <div className="side-label">Inteligencia</div>
            <div className="side-item"><span className="ic"></span>Sourcing IA</div>
            <div className="side-item"><span className="ic"></span>Comparador</div>
            <div className="side-item"><span className="ic"></span>Alertas <span className="count">4</span></div>
          </aside>
          <div className="main">
            <div className="main-head">
              <div>
                <h3>Proveedores activos</h3>
                <p>248 registros · Actualizado hace 4 min</p>
              </div>
              <div className="search-bar">
                <input type="text" placeholder="Buscar proveedor, RUC, categoría…" />
                <button className="btn-mini">+ Nuevo</button>
              </div>
            </div>

            <div className="kpis">
              <div className="kpi">
                <div className="kpi-label">Gasto YTD</div>
                <div className="kpi-val">$4.82<span style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 400 }}> M</span></div>
                <div className="kpi-delta up">↑ 12.4% vs. Q3</div>
              </div>
              <div className="kpi">
                <div className="kpi-label">OC abiertas</div>
                <div className="kpi-val">32</div>
                <div className="kpi-delta flat">↔ sin cambio</div>
              </div>
              <div className="kpi">
                <div className="kpi-label">Score prom.</div>
                <div className="kpi-val">8.6<span style={{ fontSize: '14px', color: 'var(--muted)', fontWeight: 400 }}> /10</span></div>
                <div className="kpi-delta up">↑ 0.3 pts</div>
              </div>
              <div className="kpi">
                <div className="kpi-label">Riesgos altos</div>
                <div className="kpi-val">4</div>
                <div className="kpi-delta down">↑ 1 semanal</div>
              </div>
            </div>

            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Proveedor</th>
                    <th>Categoría</th>
                    <th>Score</th>
                    <th>OC activa</th>
                    <th>Riesgo</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><div className="sup"><div className="sup-logo">AC</div><div><div className="sup-name">Aceros del Centro</div><div className="sup-sub">RUC 20·5548·12</div></div></div></td>
                    <td>Metales / Placas</td>
                    <td><div className="score"><span className="num">9.2</span><div className="score-bar"><i style={{ width: '92%' }}></i></div></div></td>
                    <td className="num">OC-2041</td>
                    <td><span className="pill ok">Bajo</span></td>
                    <td><span className="pill ok">● Activo</span></td>
                  </tr>
                  <tr>
                    <td><div className="sup"><div className="sup-logo">TP</div><div><div className="sup-name">Tecnopartes S.A.</div><div className="sup-sub">RUC 30·1102·88</div></div></div></td>
                    <td>Electrónica industrial</td>
                    <td><div className="score"><span className="num">8.7</span><div className="score-bar"><i style={{ width: '87%' }}></i></div></div></td>
                    <td className="num">OC-2038</td>
                    <td><span className="pill ok">Bajo</span></td>
                    <td><span className="pill ok">● Activo</span></td>
                  </tr>
                  <tr>
                    <td><div className="sup"><div className="sup-logo">LM</div><div><div className="sup-name">Lubricantes Monterrey</div><div className="sup-sub">RFC LMO·930412</div></div></div></td>
                    <td>Químicos / Lubricantes</td>
                    <td><div className="score"><span className="num">7.4</span><div className="score-bar"><i style={{ width: '74%' }}></i></div></div></td>
                    <td className="num">OC-2035</td>
                    <td><span className="pill warn">Medio</span></td>
                    <td><span className="pill warn">● Pendiente</span></td>
                  </tr>
                  <tr>
                    <td><div className="sup"><div className="sup-logo">FN</div><div><div className="sup-name">Fundición Norte</div><div className="sup-sub">RUT 76·884·441</div></div></div></td>
                    <td>Hierro / Fundición</td>
                    <td><div className="score"><span className="num">6.1</span><div className="score-bar"><i style={{ width: '61%' }}></i></div></div></td>
                    <td className="num">OC-2029</td>
                    <td><span className="pill risk">Alto</span></td>
                    <td><span className="pill risk">● Auditoría</span></td>
                  </tr>
                  <tr>
                    <td><div className="sup"><div className="sup-logo">EM</div><div><div className="sup-name">Electro Maquinaria</div><div className="sup-sub">NIT 900·541·22</div></div></div></td>
                    <td>Maquinaria pesada</td>
                    <td><div className="score"><span className="num">8.9</span><div className="score-bar"><i style={{ width: '89%' }}></i></div></div></td>
                    <td className="num">OC-2024</td>
                    <td><span className="pill ok">Bajo</span></td>
                    <td><span className="pill muted">● En revisión</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMockup;
