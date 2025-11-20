import { useEffect, useState } from "react";
import { getActiveUsers } from "../api/shiftSession";

export const useActiveShiftUsers = () => {
  const [activeUsers, setActiveUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getActiveUsers();
        setActiveUsers(data);
      } catch (err) {
        console.error("Error fetching active shift users:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return { activeUsers, loading };
};
