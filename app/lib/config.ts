import { http, createConfig } from "wagmi";
import { base, hardhat } from "wagmi/chains";
import { injected } from "wagmi/connectors";

export const BANK_RUN_ADDRESS = (process.env.NEXT_PUBLIC_BANK_RUN_ADDRESS ??
  "0x0000000000000000000000000000000000000000") as `0x${string}`;

export const BANK_TOKEN_ADDRESS = (process.env.NEXT_PUBLIC_BANK_TOKEN_ADDRESS ??
  "0x0000000000000000000000000000000000000000") as `0x${string}`;

export const wagmiConfig = createConfig({
  chains: [base, hardhat],
  connectors: [injected()],
  transports: {
    [base.id]: http(),
    [hardhat.id]: http("http://127.0.0.1:8545"),
  },
  ssr: true,
});

export enum RoundStatus {
  Deposit = 0,
  Yield = 1,
  Withdrawal = 2,
  Complete = 3,
}

export const STATUS_LABELS: Record<RoundStatus, string> = {
  [RoundStatus.Deposit]: "Deposit Phase",
  [RoundStatus.Yield]: "Yield Accrual",
  [RoundStatus.Withdrawal]: "Withdrawal Phase",
  [RoundStatus.Complete]: "Round Complete",
};

export const STATUS_COLORS: Record<RoundStatus, string> = {
  [RoundStatus.Deposit]: "text-blue-400",
  [RoundStatus.Yield]: "text-yellow-400",
  [RoundStatus.Withdrawal]: "text-red-400",
  [RoundStatus.Complete]: "text-gray-400",
};
