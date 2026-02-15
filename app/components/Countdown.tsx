"use client";

import { useState, useEffect } from "react";
import { formatCountdown } from "../lib/format";

interface CountdownProps {
  targetTimestamp: bigint;
  label: string;
}

export function Countdown({ targetTimestamp, label }: CountdownProps) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const update = () => {
      const now = Math.floor(Date.now() / 1000);
      const target = Number(targetTimestamp);
      setRemaining(Math.max(0, target - now));
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetTimestamp]);

  return (
    <div className="text-center">
      <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-mono font-bold text-white mt-1">
        {formatCountdown(remaining)}
      </p>
    </div>
  );
}
