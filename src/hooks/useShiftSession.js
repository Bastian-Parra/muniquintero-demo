import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext.jsx";
import { startShift, closeShift, getActiveSessions } from "../api/shiftSession.js";

export const useShiftSession = () => {
  const { user } = useContext(AuthContext);
  const [activeShiftSession, setActiveShiftSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // cargar turno activo desde backend
  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;

      try {
        const res = await getActiveSessions();

        if (res.active) {
          setActiveShiftSession(res.session);
          localStorage.setItem("shift_session_id", res.session.id);
        } else {
          setActiveShiftSession(null);
          localStorage.removeItem("shift_session_id");
        }

      } catch (error) {
        console.error("Error loading shift session:", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  // iniciar turno
  const handleStart = async (shiftId) => {
    try {
      const res = await startShift(shiftId, user.id);

      setActiveShiftSession(res.session);
      localStorage.setItem("shift_session_id", res.session.id);

      return res.session;
    } catch (e) {
      console.error("Error starting shift:", e);
      throw e;
    }
  };

  // cerrar turno
  const handleEnd = async () => {
    if (!activeShiftSession) return;

    try {
      await closeShift(activeShiftSession.id);
      localStorage.removeItem("shift_session_id");
      setActiveShiftSession(null);
    } catch (e) {
      console.error("Error ending shift:", e);
      throw e;
    }
  };

  return {
    hasActiveShift: !!activeShiftSession,
    activeShiftSession,
    startShift: handleStart,
    endShift: handleEnd,
    loading,
  };
};
