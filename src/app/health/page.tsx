"use client";

import React, { useEffect, useState } from "react";

export default function Health() {
  const [status, setStatus] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    const checkHealth = async () => {
      const res = await fetch(`/api/health`);
      console.log(res, "res from server");
      if (!res.ok) {
        setStatus("Error");
        setMessage("Error");
      }
      const data = await res.json();
      setStatus(data.status);
      setMessage(data.message);
    };

    checkHealth();
  }, []);

  return (
    <div>
      <h1>Health Check</h1>
      <p>Status: {status}</p>
      <p>Message: {message}</p>
    </div>
  );
}
