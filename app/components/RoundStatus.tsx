"use client";

import { RoundInfo } from "../hooks/useRoundInfo";
import { RoundStatus as RoundStatusEnum, STATUS_LABELS, STATUS_COLORS } from "../lib/config";
import { Countdown } from "./Countdown";

interface Props {
  round: RoundInfo;
}

export function RoundStatus({ round }: Props) {
  const statusLabel = STATUS_LABELS[round.status];
  const statusColor = STATUS_COLORS[round.status];

  const getCountdownTarget = () => {
    switch (round.status) {
      case RoundStatusEnum.Deposit:
        return { target: round.depositDeadline, label: "Deposits close in" };
      case RoundStatusEnum.Yield:
        return { target: round.yieldEnd, label: "Yield accrual ends in" };
      case RoundStatusEnum.Withdrawal:
        return { target: round.withdrawalEnd, label: "Withdrawals close in" };
      default:
        return null;
    }
  };

  const countdown = getCountdownTarget();

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-300">
          Round #{round.id.toString()}
        </h2>
        <span className={`text-sm font-semibold px-3 py-1 rounded-full border ${statusColor} border-current/20 bg-current/5`}>
          {statusLabel}
        </span>
      </div>

      {/* Phase progress bar */}
      <div className="flex gap-1 mb-6">
        {[RoundStatusEnum.Deposit, RoundStatusEnum.Yield, RoundStatusEnum.Withdrawal, RoundStatusEnum.Complete].map((phase) => (
          <div
            key={phase}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              round.status >= phase
                ? phase === RoundStatusEnum.Withdrawal
                  ? "bg-red-500"
                  : phase === RoundStatusEnum.Yield
                  ? "bg-yellow-500"
                  : phase === RoundStatusEnum.Complete
                  ? "bg-gray-500"
                  : "bg-blue-500"
                : "bg-gray-800"
            }`}
          />
        ))}
      </div>

      {countdown && (
        <Countdown targetTimestamp={countdown.target} label={countdown.label} />
      )}

      {round.status === RoundStatusEnum.Complete && (
        <p className="text-center text-gray-500 text-sm">Round has ended</p>
      )}
    </div>
  );
}
