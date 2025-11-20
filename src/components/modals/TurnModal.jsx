import { useState } from "react";
import BaseModal from "./BaseModal";
import { startShift } from "../../api/shiftSession.js";

const TurnModal = ({ isOpen, user, onShiftStarted }) => {
  const [selectedShift, setSelectedShift] = useState("");
  const [loading, setLoading] = useState(false);

  const shifts = [
    { id: 3, name: "Turno Día (08:00 - 20:00)" },
    { id: 4, name: "Turno Noche (20:00 - 08:00)" },
  ];

  const handleStart = async () => {
    if (!selectedShift) {
      alert("Selecciona un turno para continuar");
      return;
    }

    setLoading(true);
    try {
      const res = await startShift(selectedShift, user.id);

      // Guardar session_id del backend
      localStorage.setItem("shift_session_id", res.session.id);

      onShiftStarted(); // notifica al parent (login)
    } catch (err) {
      alert(err.response?.data?.message || "Error al iniciar turno");
    }
    setLoading(false);
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onRequestClose={() => {}}
      title="Iniciar Turno"
      showClose={false}
      className="modal-content-base"
    >
      <div style={{ padding: "1rem" }}>
        <p style={{ marginBottom: "1rem" }}>
          Selecciona el turno que vas a iniciar:
        </p>

        <select
          className="select-input"
          value={selectedShift}
          onChange={(e) => setSelectedShift(Number(e.target.value))}
        >
          <option value="">-- Seleccionar turno --</option>
          {shifts.map((shift) => (
            <option key={shift.id} value={shift.id}>
              {shift.name}
            </option>
          ))}
        </select>

        <button
          className="btn-primary"
          style={{ marginTop: "1rem", width: "100%" }}
          onClick={handleStart}
          disabled={loading}
        >
          {loading ? "Iniciando..." : "Iniciar Turno"}
        </button>
      </div>
    </BaseModal>
  );
};

export default TurnModal;
