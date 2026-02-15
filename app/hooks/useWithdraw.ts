"use client";

import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { bankRunAbi } from "../abi/bankRun";
import { BANK_RUN_ADDRESS } from "../lib/config";

export function useWithdraw() {
  const {
    writeContract,
    data: hash,
    isPending,
  } = useWriteContract();

  const { isLoading: isWaiting, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleWithdraw = () => {
    writeContract({
      address: BANK_RUN_ADDRESS,
      abi: bankRunAbi,
      functionName: "withdraw",
    });
  };

  return {
    handleWithdraw,
    isLoading: isPending || isWaiting,
    isSuccess,
  };
}
