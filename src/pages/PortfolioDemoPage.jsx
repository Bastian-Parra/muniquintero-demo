import { useMemo } from "react";
import "../assets/styles/portfolio-demo.css";

function PortfolioDemoPage() {
  const stats = useMemo(
    () => ({
      reportsToday: Math.floor(Math.random() * 40) + 10,
      activeUnits: Math.floor(Math.random() * 15) + 5,
      avgResponse: Math.floor(Math.random() * 12) + 4,
      resolvedRate: Math.floor(Math.random() * 20) + 75,
    }),
    []
  );

  const latestEvents = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => ({
        id: index + 1,
        zone: `Zona ${String.fromCharCode(65 + index)}`,
        type: ["Incidencia vial", "Ruido molesto", "Patrullaje preventivo", "Apoyo comunitario"][index % 4],
        status: ["Resuelto", "En curso", "Derivado"][index % 3],
      })),
    []
  );

  return (
    <main className="portfolio-demo-page">
      <section className="portfolio-demo-hero">
        <h1>Demo de Plataforma de Gestión</h1>
        <p>
          Vista de portafolio con datos simulados. No utiliza endpoints internos ni
          información sensible.
        </p>
      </section>

      <section className="portfolio-demo-stats">
        <article>
          <h2>Reportes hoy</h2>
          <p>{stats.reportsToday}</p>
        </article>
        <article>
          <h2>Unidades activas</h2>
          <p>{stats.activeUnits}</p>
        </article>
        <article>
          <h2>Respuesta promedio</h2>
          <p>{stats.avgResponse} min</p>
        </article>
        <article>
          <h2>Resolución</h2>
          <p>{stats.resolvedRate}%</p>
        </article>
      </section>

      <section className="portfolio-demo-table">
        <h2>Eventos recientes (simulados)</h2>
        <div>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Zona</th>
                <th>Tipo</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {latestEvents.map((event) => (
                <tr key={event.id}>
                  <td>#{event.id}</td>
                  <td>{event.zone}</td>
                  <td>{event.type}</td>
                  <td>{event.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default PortfolioDemoPage;
