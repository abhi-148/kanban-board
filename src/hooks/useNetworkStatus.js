import { useEffect } from "react";
import { useBoardStore } from "../store/useBoardStore";

/**
 * WHY custom hook?
 * - Separation of concerns
 * - Clean lifecycle management
 */

export const useNetworkStatus = () => {
  const setOnlineStatus = useBoardStore((s) => s.setOnlineStatus);

  useEffect(() => {
    const handleOnline = () => setOnlineStatus(true);
    const handleOffline = () => setOnlineStatus(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
};
