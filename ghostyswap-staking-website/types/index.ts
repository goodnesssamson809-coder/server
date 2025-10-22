import { Address } from "viem";

export interface PageTitleProps {
  title: string;
  backTo?: string;
}

export interface StakingFormProps {
  account: Address;
}

export interface StakePlan {
  id: string;
  title: string;
  endDate: string;
  months: number;
  apy: number;
  staked: string;
  rewards: string;
  wallet: Address;
}

export interface StakeListItemProps {
  plan: StakePlan;
  account: Address;
}

export interface StakePlanProps {
  apy: number;
  durationMonths: number;
  account: Address;
}

export interface Transaction {
  id: string;
  type: "stake" | "withdraw";
  status: "pending" | "canceled" | "success";
  date: Date;
  price: CurrencyDetails;
  amount: CurrencyDetails;
}

export interface CurrencyDetails {
  amount: number;
  symbol: string;
}

export interface PortfolioEntry {
  depositOwner: Address;
  depositTime: bigint;
  depositValue: bigint;
  id: bigint;
  isWithdrawn: boolean;
  timeLockInSeconds: bigint;
}

export interface PortfolioProps {
  portfolio: PortfolioEntry[];
  account: Address;
}

export interface TimerProps {
  endDateTime: Date;
  onEnd: () => void;
}
