"use client";

import { useAccount } from "wagmi";
import { UserDepositInfo } from "../hooks/useUserDeposit";
import { useEstimatedPayout } from "../hooks/useEstimatedPayout";
import { RoundInfo } from "../hooks/useRoundInfo";
import { formatBank } from "../lib/format";
import { RoundStatus } from "../lib/config";

interface Props {
  round: RoundInfo;
  userDeposit: UserDepositInfo | undefined;
}

export function PlayerStats({ round, userDeposit }: Props) {
  const { isConnected } = useAccount();
  const { data: estimatedPayout } = useEstimatedPayout(round.id);

  if (!isConnected) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Your Position</h3>
        <p className="text-gray-500 text-sm">Connect wallet to view your stats.</p>
      </div>
    );
  }

  if (!userDeposit?.deposited) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Your Position</h3>
        <p className="text-gray-500 text-sm">No deposit in this round.</p>
      </div>
    );
  }

  const depositAmount = userDeposit.amount;
  const payout = userDeposit.withdrawn ? userDeposit.withdrawnAmount : (estimatedPayout ?? 0n);
  const profitLoss = payout - depositAmount;
  const isProfitable = profitLoss > 0n;
  const profitPct = depositAmount > 0n
    ? Number((profitLoss * 10000n) / depositAmount) / 100
    : 0;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">Your Position</h3>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Deposited</span>
          <span className="font-mono text-white">{formatBank(depositAmount)} BANK</span>
        </div>

        <div className="flex justify-between">
          <span className="text-sm text-gray-400">
            {userDeposit.withdrawn ? "Received" : "Est. Payout"}
          </span>
          <span className={`font-mono font-bold ${isProfitable ? "text-green-400" : "text-red-400"}`}>
            {formatBank(payout)} BANK
          </span>
        </div>

        <div className="flex justify-between border-t border-gray-800 pt-3">
          <span className="text-sm text-gray-400">P&L</span>
          <div className="text-right">
            <span className={`font-mono font-bold ${isProfitable ? "text-green-400" : "text-red-400"}`}>
              {isProfitable ? "+" : ""}{formatBank(profitLoss)} BANK
            </span>
            <span className={`text-xs ml-2 ${isProfitable ? "text-green-600" : "text-red-600"}`}>
              ({isProfitable ? "+" : ""}{profitPct.toFixed(1)}%)
            </span>
          </div>
        </div>

        <div className="flex justify-between">
          <span className="text-sm text-gray-400">Status</span>
          <span className={`text-sm font-semibold ${
            userDeposit.withdrawn
              ? "text-gray-400"
              : round.status === RoundStatus.Withdrawal
              ? "text-red-400 animate-pulse"
              : "text-blue-400"
          }`}>
            {userDeposit.withdrawn
              ? "Withdrawn"
              : round.status === RoundStatus.Withdrawal
              ? "WITHDRAW NOW!"
              : "Locked"}
          </span>
        </div>
      </div>
    </div>
  );
}
