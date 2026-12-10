"use client";

import { useEffect, useState } from "react";

export default function ListedAgo({ minutes: initialMinutes }: { minutes: number }) {
  const [minutes, setMinutes] = useState(initialMinutes);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMinutes((m) => m + 1);
    }, 60000);

    return () => clearInterval(intervalId);
  }, []);

  return <span>Listed {minutes} min ago</span>;
}