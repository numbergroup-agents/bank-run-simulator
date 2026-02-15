"use client";

import { useAccount } from "wagmi";
import { useCurrentRoundId, useRoundInfo } from "../hooks/useRoundInfo";
import { useUserDeposit } from "../hooks/useUserDeposit";
import { RoundStatus } from "./RoundStatus";
import { PoolDisplay } from "./PoolDisplay";
import { DepositForm } from "./DepositForm";
import { WithdrawButton } from "./WithdrawButton";
import { PanicMeter } from "./PanicMeter";
import { PlayerStats } from "./PlayerStats";
import { WithdrawalFeed } from "./WithdrawalFeed";

export function GameDashboard() {
  const { isConnected } = useAccount();
  const { data: roundId } = useCurrentRoundId();
  const { roundInfo, isLoading } = useRoundInfo(roundId);
  const { deposit: userDeposit } = useUserDeposit(roundId);

  if (!isConnected) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-white mb-4">Bank Run Simulator</h2>
        <p className="text-gray-400 text-lg mb-2">
          Get in early. Get out faster. Or lose everything.
        </p>
        <p className="text-gray-600 text-sm">Connect your wallet to play.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-red-500 mx-auto mb-4" />
        <p className="text-gray-500">Loading round data...</p>
      </div>
    );
  }

  if (!roundInfo || roundId === 0n) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-white mb-4">No Active Round</h2>
        <p className="text-gray-400">Waiting for the next round to begin...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Round Status */}
      <RoundStatus round={roundInfo} />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <PoolDisplay round={roundInfo} />
          <PanicMeter round={roundInfo} />
          <WithdrawalFeed />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <PlayerStats round={roundInfo} userDeposit={userDeposit} />
          <DepositForm round={roundInfo} hasDeposited={userDeposit?.deposited ?? false} />
          <WithdrawButton round={roundInfo} userDeposit={userDeposit} />
        </div>
      </div>
    </div>
  );
}
