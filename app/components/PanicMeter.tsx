"use client";

import { RoundInfo } from "../hooks/useRoundInfo";
import { RoundStatus } from "../lib/config";

interface Props {
  round: RoundInfo;
}

export function PanicMeter({ round }: Props) {
  if (round.status !== RoundStatus.Withdrawal) {
    return null;
  }

  const yieldedPool = (round.totalDeposited * 140n) / 100n;
  const drained = yieldedPool > 0n
    ? Number((yieldedPool - round.currentPool) * 100n / yieldedPool)
    : 0;

  // Panic level based on drain percentage and withdrawal count
  const panicLevel = Math.min(100, Math.round(drained * 1.5));

  const getLabel = () => {
    if (panicLevel < 20) return "CALM";
    if (panicLevel < 40) return "UNEASY";
    if (panicLevel < 60) return "ANXIOUS";
    if (panicLevel < 80) return "PANIC";
    return "TOTAL CHAOS";
  };

  const getGradient = () => {
    if (panicLevel < 20) return "from-green-500 to-green-400";
    if (panicLevel < 40) return "from-green-400 to-yellow-400";
    if (panicLevel < 60) return "from-yellow-400 to-orange-400";
    if (panicLevel < 80) return "from-orange-400 to-red-500";
    return "from-red-500 to-red-900";
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider">Panic Meter</h3>
        <span className={`text-sm font-bold ${
          panicLevel >= 60 ? "text-red-400 animate-pulse" : "text-yellow-400"
        }`}>
          {getLabel()}
        </span>
      </div>

      <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${getGradient()} transition-all duration-500`}
          style={{ width: `${Math.max(2, panicLevel)}%` }}
        />
      </div>

      <div className="flex justify-between mt-2 text-xs text-gray-600">
        <span>Calm</span>
        <span>Total Chaos</span>
      </div>
    </div>
  );
}
