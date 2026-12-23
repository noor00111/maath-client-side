"use client";

import { useEffect, useState } from "react";

type Status = "checking" | "ok" | "db-down" | "down";

type HealthResponse = {
  success: boolean;
  db: "up" | "down";
};

const labels: Record<Status, string> = {
  checking: "Checking API...",
  ok: "API and database connected",
  "db-down": "API is up but the database is not connected",
  down: "Can't reach the API",
};

export default function HealthStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json() as Promise<HealthResponse>)
      .then((data) => setStatus(data.db === "up" ? "ok" : "db-down"))
      .catch(() => setStatus("down"));
  }, []);

  const dotColor =
    status === "ok" ? "bg-green-600" : status === "checking" ? "bg-gray-400" : "bg-red-600";

  return (
    <p role="status" className="inline-flex items-center gap-2 text-sm">
      <span aria-hidden="true" className={`size-2.5 rounded-full ${dotColor}`} />
      {labels[status]}
    </p>
  );
}
