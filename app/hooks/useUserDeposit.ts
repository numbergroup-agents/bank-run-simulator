"use client";

import { useReadContract } from "wagmi";
import { useAccount } from "wagmi";
import { bankRunAbi } from "../abi/bankRun";
import { BANK_RUN_ADDRESS } from "../lib/config";

export interface UserDepositInfo {
  amount: bigint;
  deposited: boolean;
  withdrawn: boolean;
  withdrawnAmount: bigint;
}

export function useUserDeposit(roundId: bigint | undefined) {
  const { address } = useAccount();

  const result = useReadContract({
    address: BANK_RUN_ADDRESS,
    abi: bankRunAbi,
    functionName: "getUserDeposit",
    args: roundId && address ? [roundId, address] : undefined,
    query: {
      enabled: !!roundId && roundId > 0n && !!address,
      refetchInterval: 5000,
    },
  });

  const deposit: UserDepositInfo | undefined = result.data
    ? {
        amount: result.data[0],
        deposited: result.data[1],
        withdrawn: result.data[2],
        withdrawnAmount: result.data[3],
      }
    : undefined;

  return { ...result, deposit };
}
