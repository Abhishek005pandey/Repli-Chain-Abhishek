import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [status, setStatus] = useState("Checking...");
  const [version, setVersion] = useState("-");
  const [logs, setLogs] = useState([]);

  async function fetchStatus() {
    try {
      const res = await axios.get("http://localhost:5000/api/status");
      setStatus(res.data.status);
      setVersion(res.data.version);
    } catch {
      setStatus("Backend not responding ❌");
      setVersion("-");
    }
  }

  async function fetchLogs() {
    try {
      const res = await axios.get("http://localhost:5000/api/deployments/all");
      setLogs(res.data || []);
    } catch {
      setLogs([{ version: "N/A", status: "Error fetching logs" }]);
    }
  }

  useEffect(() => {
    fetchStatus();
    fetchLogs();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>RepliChain Dashboard</h1>
      <p><b>Status:</b> {status}</p>
      <p><b>Version:</b> {version}</p>

      <h3>Deployment Logs</h3>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>
            Version {log.version || "-"} — {log.status || "unknown"} (
            {new Date(log.timestamp).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
}
