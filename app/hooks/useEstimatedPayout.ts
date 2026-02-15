"use client";

import { useReadContract, useAccount } from "wagmi";
import { bankRunAbi } from "../abi/bankRun";
import { BANK_RUN_ADDRESS } from "../lib/config";

export function useEstimatedPayout(roundId: bigint | undefined) {
  const { address } = useAccount();

  return useReadContract({
    address: BANK_RUN_ADDRESS,
    abi: bankRunAbi,
    functionName: "getEstimatedPayout",
    args: roundId && address ? [roundId, address] : undefined,
    query: {
      enabled: !!roundId && roundId > 0n && !!address,
      refetchInterval: 3000,
    },
  });
}
