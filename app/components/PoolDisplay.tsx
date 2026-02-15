"use client";

import { RoundInfo } from "../hooks/useRoundInfo";
import { formatBank, formatPct } from "../lib/format";
import { RoundStatus } from "../lib/config";

interface Props {
  round: RoundInfo;
}

export function PoolDisplay({ round }: Props) {
  const totalDeposited = round.totalDeposited;
  const currentPool = round.currentPool;

  // Pool health: ratio of current pool to total deposited (with yield)
  const yieldedPool = round.status >= RoundStatus.Withdrawal
    ? (totalDeposited * 140n) / 100n
    : totalDeposited;

  const poolHealthPct = yieldedPool > 0n
    ? Number((currentPool * 10000n) / yieldedPool) / 100
    : 100;

  // Color based on pool health
  const getHealthColor = () => {
    if (poolHealthPct > 70) return "text-green-400";
    if (poolHealthPct > 40) return "text-yellow-400";
    if (poolHealthPct > 10) return "text-orange-400";
    return "text-red-500";
  };

  const getBarColor = () => {
    if (poolHealthPct > 70) return "bg-green-500";
    if (poolHealthPct > 40) return "bg-yellow-500";
    if (poolHealthPct > 10) return "bg-orange-500";
    return "bg-red-600";
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">Pool Status</h3>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">Current Pool</span>
            <span className={`font-mono font-bold ${getHealthColor()}`}>
              {formatBank(currentPool)} BANK
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getBarColor()}`}
              style={{ width: `${Math.max(1, poolHealthPct)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500">Total Deposited</p>
            <p className="font-mono text-white">{formatBank(totalDeposited)} BANK</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Withdrawals</p>
            <p className="font-mono text-white">{round.withdrawalCount.toString()}</p>
          </div>
        </div>

        {round.status >= RoundStatus.Withdrawal && (
          <div className="pt-2 border-t border-gray-800">
            <p className="text-xs text-gray-500">Pool Drained</p>
            <p className={`font-mono text-lg font-bold ${getHealthColor()}`}>
              {formatPct(1 - poolHealthPct / 100)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
