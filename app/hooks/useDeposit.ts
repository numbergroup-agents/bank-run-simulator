"use client";

import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, maxUint256 } from "viem";
import { bankRunAbi, erc20Abi } from "../abi/bankRun";
import { BANK_RUN_ADDRESS, BANK_TOKEN_ADDRESS } from "../lib/config";

export function useDeposit() {
  const {
    writeContract: approve,
    data: approveHash,
    isPending: isApproving,
  } = useWriteContract();

  const {
    writeContract: deposit,
    data: depositHash,
    isPending: isDepositing,
  } = useWriteContract();

  const { isLoading: isWaitingApprove, isSuccess: approveConfirmed } =
    useWaitForTransactionReceipt({ hash: approveHash });

  const { isLoading: isWaitingDeposit, isSuccess: depositConfirmed } =
    useWaitForTransactionReceipt({ hash: depositHash });

  const handleDeposit = async (amount: string) => {
    const value = parseEther(amount);

    // First approve
    approve(
      {
        address: BANK_TOKEN_ADDRESS,
        abi: erc20Abi,
        functionName: "approve",
        args: [BANK_RUN_ADDRESS, maxUint256],
      },
      {
        onSuccess: () => {
          // Then deposit
          deposit({
            address: BANK_RUN_ADDRESS,
            abi: bankRunAbi,
            functionName: "deposit",
            args: [value],
          });
        },
      }
    );
  };

  return {
    handleDeposit,
    isLoading: isApproving || isWaitingApprove || isDepositing || isWaitingDeposit,
    isSuccess: depositConfirmed,
    approveConfirmed,
  };
}
