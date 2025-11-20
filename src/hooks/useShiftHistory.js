import { useEffect, useState } from "react";
import { getShiftHistory } from "../api/shiftSession.js";

export function useShiftHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getShiftHistory();
        setHistory(res);
      } catch (err) {
        console.error("Error loading shift history:", err);
      }
    };

    load();
  }, []);

  return { history };
}
