"use client";

import { useWithdraw } from "../hooks/useWithdraw";
import { useEstimatedPayout } from "../hooks/useEstimatedPayout";
import { RoundInfo } from "../hooks/useRoundInfo";
import { UserDepositInfo } from "../hooks/useUserDeposit";
import { RoundStatus } from "../lib/config";
import { formatBank } from "../lib/format";

interface Props {
  round: RoundInfo;
  userDeposit: UserDepositInfo | undefined;
}

export function WithdrawButton({ round, userDeposit }: Props) {
  const { handleWithdraw, isLoading, isSuccess } = useWithdraw();
  const { data: estimatedPayout } = useEstimatedPayout(round.id);

  const isWithdrawalPhase = round.status === RoundStatus.Withdrawal;
  const hasDeposited = userDeposit?.deposited ?? false;
  const hasWithdrawn = userDeposit?.withdrawn ?? false;
  const canWithdraw = isWithdrawalPhase && hasDeposited && !hasWithdrawn;

  if (!isWithdrawalPhase) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 opacity-60">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Withdraw</h3>
        <p className="text-gray-500 text-sm">Withdrawals are not open yet.</p>
      </div>
    );
  }

  if (hasWithdrawn) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Withdraw</h3>
        <p className="text-gray-400 text-sm">
          You&apos;ve already withdrawn{" "}
          <span className="text-white font-mono font-bold">
            {formatBank(userDeposit?.withdrawnAmount)} BANK
          </span>
        </p>
      </div>
    );
  }

  if (!hasDeposited) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 opacity-60">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Withdraw</h3>
        <p className="text-gray-500 text-sm">No deposit in this round.</p>
      </div>
    );
  }

  // Calculate profit/loss
  const depositAmount = userDeposit?.amount ?? 0n;
  const payout = estimatedPayout ?? 0n;
  const profitLoss = payout - depositAmount;
  const isProfitable = profitLoss > 0n;

  return (
    <div className={`bg-gray-900 border rounded-xl p-6 ${
      canWithdraw ? "border-red-900/50 animate-pulse" : "border-gray-800"
    }`}>
      <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">Withdraw Now</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Your deposit</span>
          <span className="font-mono text-white">{formatBank(depositAmount)} BANK</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Estimated payout</span>
          <span className={`font-mono font-bold ${isProfitable ? "text-green-400" : "text-red-400"}`}>
            {formatBank(payout)} BANK
          </span>
        </div>
        <div className="flex justify-between border-t border-gray-800 pt-2">
          <span className="text-sm text-gray-400">P&L</span>
          <span className={`font-mono font-bold ${isProfitable ? "text-green-400" : "text-red-400"}`}>
            {isProfitable ? "+" : ""}{formatBank(profitLoss)} BANK
          </span>
        </div>
      </div>

      <button
        onClick={handleWithdraw}
        disabled={!canWithdraw || isLoading}
        className={`w-full py-3 font-semibold rounded-lg transition-colors ${
          canWithdraw
            ? "bg-red-600 hover:bg-red-500 text-white"
            : "bg-gray-700 text-gray-500"
        }`}
      >
        {isLoading
          ? "Withdrawing..."
          : isSuccess
          ? "Withdrawn!"
          : "WITHDRAW NOW"}
      </button>

      {canWithdraw && round.currentPool < round.totalDeposited && (
        <p className="text-xs text-red-400 text-center mt-2 animate-pulse">
          Pool is draining! Withdraw before it&apos;s gone!
        </p>
      )}
    </div>
  );
}
