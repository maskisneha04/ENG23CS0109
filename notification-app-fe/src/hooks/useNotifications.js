import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchNotifications();

      if (data.error) {
        setError(data.error);
        setNotifications([]);
      } else {
        setError(null);
        setNotifications(data.notifications ?? []);
      }
      setLoading(false);
    };

    load();
  }, []);

  return { notifications, loading, error };
}
