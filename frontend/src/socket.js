import { io } from "socket.io-client";
/**
 * Initializes and returns a socket.io client instance.
 * Uses Vite environment variable `VITE_BACKEND_URL`.
 */

export const initSocket = async () => {
  const options = {
    forceNew: true,
    reconnectionAttempts: Infinity,
    timeout: 30000,
    transports: ["websocket"],
  };

  return io(
    import.meta.env.VITE_BACKEND_URL || "http://localhost:3000",
    options
  );
};
