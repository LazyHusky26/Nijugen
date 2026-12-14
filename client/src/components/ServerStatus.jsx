import { useEffect, useState } from "react";
import { api } from "../lib/api.js";

// Temporary: proves the browser can talk to the Bun server
export default function ServerStatus() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    api("/health")
      .then(() => setStatus("connected"))
      .catch(() => setStatus("offline"));
  }, []);

  return <p className="text-sm text-muted">Server: {status}</p>;
}
