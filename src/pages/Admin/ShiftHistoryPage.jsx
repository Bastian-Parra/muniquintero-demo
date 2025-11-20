import { useShiftHistory } from "../../hooks/useShiftHistory";
import ContainerSection from "../../components/ContainerSection";
import "../../assets/styles/history.css";
import { useState } from "react";

export default function ShiftHistoryPage() {
  const { history } = useShiftHistory();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Calcular total de páginas
  const totalPages = Math.ceil(history.length / itemsPerPage);

  // Usuarios que se muestran en la página actual
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = history.slice(startIndex, startIndex + itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <ContainerSection>
      <h2>Historial de Turnos CEMCO</h2>
      <table className="shift-history-table">
        <thead>
          <tr>
            <th>ID Sesión</th>
            <th>Usuario</th>
            <th>Inicio</th>
            <th>Término</th>
          </tr>
        </thead>

        <tbody>
          {paginatedUsers.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.user.username}</td>
              <td>{new Date(s.start_datetime).toLocaleString()}</td>
              <td>
                {s.end_datetime
                  ? new Date(s.end_datetime).toLocaleString()
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          Anterior
        </button>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <button onClick={handleNextPage} disabled={currentPage === totalPages}>
          Siguiente
        </button>
      </div>
    </ContainerSection>
  );
}
