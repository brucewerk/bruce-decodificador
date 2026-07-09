import { useState, useEffect } from "react";
import { Wifi, WifiOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">(
    "checking",
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    const checkApi = async () => {
      try {
        // Usa a URL base sem /history para verificar se o servidor está online
        const baseUrl =
          import.meta.env.VITE_API_URL || "http://localhost:3333/api/v1";
        const response = await fetch(`${baseUrl}/history`);
        if (response.ok) {
          setApiStatus("online");
        } else {
          setApiStatus("offline");
        }
      } catch {
        setApiStatus("offline");
      }
    };

    checkApi();
    const interval = setInterval(checkApi, 30000);
    return () => clearInterval(interval);
  }, []);

  const isConnected = isOnline && apiStatus === "online";

  return (
    <AnimatePresence>
      <motion.div
        className="connectionStatus"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        title={
          isConnected ? "Conectado ao servidor" : "Sem conexão com o servidor"
        }
      >
        {isConnected ? (
          <Wifi size={16} className="statusOnline" />
        ) : (
          <WifiOff size={16} className="statusOffline" />
        )}
        <span className="statusText">{isConnected ? "Online" : "Offline"}</span>
      </motion.div>
    </AnimatePresence>
  );
}
