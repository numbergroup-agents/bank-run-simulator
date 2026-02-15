"use client";

import { useState } from "react";
import { useDeposit } from "../hooks/useDeposit";
import { RoundStatus } from "../lib/config";
import { RoundInfo } from "../hooks/useRoundInfo";

interface Props {
  round: RoundInfo;
  hasDeposited: boolean;
}

export function DepositForm({ round, hasDeposited }: Props) {
  const [amount, setAmount] = useState("");
  const { handleDeposit, isLoading, isSuccess } = useDeposit();

  const isDepositPhase = round.status === RoundStatus.Deposit;
  const canDeposit = isDepositPhase && !hasDeposited;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !canDeposit) return;
    handleDeposit(amount);
  };

  if (!isDepositPhase) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 opacity-60">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Deposit</h3>
        <p className="text-gray-500 text-sm">Deposits are closed for this phase.</p>
      </div>
    );
  }

  if (hasDeposited) {
    return (
      <div className="bg-gray-900 border border-green-900/50 rounded-xl p-6">
        <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-2">Deposit</h3>
        <p className="text-green-400 text-sm font-semibold">
          You&apos;ve deposited this round. Wait for the withdrawal phase.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 border border-blue-900/50 rounded-xl p-6">
      <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">Deposit BANK Tokens</h3>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Amount</span>
            <span>Min: 10 / Max: 10,000</span>
          </div>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1000"
              min="10"
              max="10000"
              step="any"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-blue-500 transition-colors"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
              BANK
            </span>
          </div>
          <p className="text-xs text-gray-600 mt-1">0.5% fee applies (50% burned, 50% retained)</p>
        </div>

        <div className="flex gap-2">
          {["100", "500", "1000", "5000"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmount(preset)}
              className="flex-1 px-2 py-1.5 text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={!canDeposit || isLoading || !amount}
          className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 font-semibold rounded-lg transition-colors"
        >
          {isLoading
            ? "Processing..."
            : isSuccess
            ? "Deposited!"
            : "Deposit BANK"}
        </button>
      </form>
    </div>
  );
}
