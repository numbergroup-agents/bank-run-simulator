"use client";

import { useWatchContractEvent } from "wagmi";
import { useState } from "react";
import { bankRunAbi } from "../abi/bankRun";
import { BANK_RUN_ADDRESS } from "../lib/config";
import { formatBank } from "../lib/format";

interface WithdrawalEvent {
  user: string;
  payout: bigint;
  poolRemaining: bigint;
  timestamp: number;
}

export function WithdrawalFeed() {
  const [events, setEvents] = useState<WithdrawalEvent[]>([]);

  useWatchContractEvent({
    address: BANK_RUN_ADDRESS,
    abi: bankRunAbi,
    eventName: "Withdrawn",
    onLogs(logs) {
      const newEvents = logs.map((log) => ({
        user: (log.args as { user: string }).user,
        payout: (log.args as { payout: bigint }).payout,
        poolRemaining: (log.args as { poolRemaining: bigint }).poolRemaining,
        timestamp: Date.now(),
      }));
      setEvents((prev) => [...newEvents, ...prev].slice(0, 20));
    },
  });

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h3 className="text-sm text-gray-500 uppercase tracking-wider mb-4">
        Live Withdrawals
      </h3>

      {events.length === 0 ? (
        <p className="text-gray-600 text-sm text-center py-4">No withdrawals yet...</p>
      ) : (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {events.map((event, i) => (
            <div
              key={`${event.user}-${event.timestamp}-${i}`}
              className="flex items-center justify-between text-sm py-2 border-b border-gray-800/50 animate-fadeIn"
            >
              <span className="text-gray-400 font-mono">
                {event.user.slice(0, 6)}...{event.user.slice(-4)}
              </span>
              <span className="text-red-400 font-mono font-bold">
                -{formatBank(event.payout)} BANK
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
