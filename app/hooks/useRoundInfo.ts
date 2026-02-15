"use client";

import { useReadContract } from "wagmi";
import { bankRunAbi } from "../abi/bankRun";
import { BANK_RUN_ADDRESS, RoundStatus } from "../lib/config";

export interface RoundInfo {
  id: bigint;
  startTime: bigint;
  depositDeadline: bigint;
  yieldEnd: bigint;
  withdrawalEnd: bigint;
  totalDeposited: bigint;
  currentPool: bigint;
  withdrawalCount: bigint;
  status: RoundStatus;
}

export function useCurrentRoundId() {
  return useReadContract({
    address: BANK_RUN_ADDRESS,
    abi: bankRunAbi,
    functionName: "currentRoundId",
    query: { refetchInterval: 5000 },
  });
}

export function useRoundInfo(roundId: bigint | undefined) {
  const result = useReadContract({
    address: BANK_RUN_ADDRESS,
    abi: bankRunAbi,
    functionName: "getRoundInfo",
    args: roundId ? [roundId] : undefined,
    query: {
      enabled: !!roundId && roundId > 0n,
      refetchInterval: 3000,
    },
  });

  const roundInfo: RoundInfo | undefined = result.data
    ? {
        id: result.data[0],
        startTime: result.data[1],
        depositDeadline: result.data[2],
        yieldEnd: result.data[3],
        withdrawalEnd: result.data[4],
        totalDeposited: result.data[5],
        currentPool: result.data[6],
        withdrawalCount: result.data[7],
        status: result.data[8] as RoundStatus,
      }
    : undefined;

  return { ...result, roundInfo };
}
