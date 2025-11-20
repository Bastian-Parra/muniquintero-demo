import {
  LogoutIcon,
  HistorialIcon,
  HamburgerIcon,
} from "../components/icons/NavIcons.jsx";
import BaseModal from "../components/modals/BaseModal.jsx";
import { useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useState } from "react";
import "../assets/styles/sidebar.css";

import { useShiftSession } from "../hooks/useShiftSession.js";
import { startShift, closeShift } from "../api/shiftSession.js";
import ToastsTypes from "../components/toasts/toasts.js";

function Sidebar() {
  const { logout, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    hasActiveShift,
    activeShiftSession,
    startShift: startShiftFN,
    endShift: endShiftFN,
    loading,
  } = useShiftSession();

  if (!user) return null;

  const handleStartShift = async () => {
    try {
      await startShiftFN(3); // o 4 según el turno
      ToastsTypes.TurnStarted();
    } catch {
      ToastsTypes.TurnError();
    }
  };

  const handleEndShift = async () => {
    try {
      await endShiftFN();
      ToastsTypes.TurnFinished();
    } catch {
      ToastsTypes.TurnFinishedError();
    }
  };

  const handleCloseModal = () => setShowModal(false);
  const handleConfirmLogout = () => {
    logout();
    setShowModal(false);
  };
  const handleLogoutClick = () => setShowModal(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <>
      <button className="hamburger-btn" onClick={toggleSidebar}>
        <HamburgerIcon />
      </button>

      <aside className={sidebarOpen ? "active" : ""}>
        <ul className={menuOpen ? "show" : ""}>
          {user.role === "SUPERVISOR" && (
            <>
              <label>OPCIONES SUPERVISOR</label>
              <li>
                <a
                  href="/supervisor-dashboard"
                  className={
                    location.pathname === "/supervisor-dashboard"
                      ? "active"
                      : ""
                  }
                >
                  📈 Estadísticas
                </a>
              </li>

              <li>
                <a
                  href="/reports"
                  className={location.pathname === "/reports" ? "active" : ""}
                >
                  🗂️ Reportes
                </a>
              </li>

              <li>
                <a
                  href="/reports-map"
                  className={
                    location.pathname === "/reports-map" ? "active" : ""
                  }
                >
                  🗺️ Mapa de Reportes
                </a>
              </li>

              <li>
                <a
                  href="/shift-history"
                  className={
                    location.pathname.startsWith("/shift-history")
                      ? "active"
                      : ""
                  }
                >
                  📜 Historial de Turnos
                </a>
              </li>

              {user.id_rol === 1 && (
                <>
                  <label>OPCIONES ADMINISTRADOR</label>

                  <li>
                    <a
                      href="/admin/situations"
                      className={
                        location.pathname.startsWith("/admin/situations")
                          ? "active"
                          : ""
                      }
                    >
                      📋 Situaciones e Instituciones
                    </a>
                  </li>

                  <li>
                    <a
                      href="/admin/accounts"
                      className={
                        location.pathname.startsWith("/admin/accounts")
                          ? "active"
                          : ""
                      }
                    >
                      🔒 Cuentas
                    </a>
                  </li>
                </>
              )}
            </>
          )}
        </ul>

        {/* ------- BOTONES DEL CENCO (TURNOS) ------- */}
        <div className="logout-container">
          {user.role === "CENCO" &&
            (!hasActiveShift ? (
              <a onClick={handleStartShift} className="start-shift-btn">
                🔵 Iniciar Turno
              </a>
            ) : (
              <a onClick={handleEndShift} className="end-shift-btn">
                🔴 Cerrar Turno
              </a>
            ))}

          <a href="#" onClick={handleLogoutClick} className="logout-btn">
            <LogoutIcon /> Cerrar Sesión
          </a>
        </div>
      </aside>

      <BaseModal
        isOpen={showModal}
        onRequestClose={handleCloseModal}
        title="Cerrar Sesión"
      >
        <div>
          <p>¿Estás seguro/a de que deseas salir?</p>
          <div className="modal-actions">
            <button className="modal-btn delete" onClick={handleConfirmLogout}>
              Sí
            </button>
            <button className="modal-btn no" onClick={handleCloseModal}>
              No
            </button>
          </div>
        </div>
      </BaseModal>
    </>
  );
}

export default Sidebar;
