"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useReadContract } from "wagmi";
import { stakingAddress, stakingABI } from "@/lib/contracts";
import { Checkbox, Field } from "@headlessui/react";
import BalanceCard from "@/components/staking/balance-card";
import { BigIntDisplay } from "@/components/big-int-display";

type MainCardProps = {
  onStake: () => void;
};

function getTotalStaked() {
  const { data: totalStaked, status } = useReadContract({
    address: stakingAddress,
    abi: stakingABI,
    functionName: "getDepositedBalance",
    args: [],
  });

  return { totalStaked, status };
}

function getTotalRewardsPaid() {
  const { data: totalRewardsPaid, status } = useReadContract({
    address: stakingAddress,
    abi: stakingABI,
    functionName: "getRewardsPaidBalance",
    args: [],
  });

  return { totalRewardsPaid, status };
}

export default function MainCard({ onStake }: MainCardProps) {
  const [enabled, setEnabled] = useState(false);

  const { totalStaked } = getTotalStaked();
  const { totalRewardsPaid } = getTotalRewardsPaid();

  return (
    <div className="bg-block block-border rounded-[20px] p-4 w-[min(376px,100%)] flex flex-col gap-6">
      <BalanceCard />
      <div className="flex flex-col gap-2.5">
        <DetailCard
          title="Total Staked"
          iconPath="/icons/ph_hand-deposit-bold.svg"
        >
          <span className="text-transparent bg-gradient-to-r from-[#84ADFF] to-[#2169F5] bg-clip-text text-[0.825rem] font-semibold">
            {totalStaked ? (
              <BigIntDisplay
                value={totalStaked as bigint}
                decimals={18}
                precision={4}
              />
            ) : (
              0
            )}{" "}
            GHOST
          </span>
        </DetailCard>
        <DetailCard
          title="Total Rewards Paid"
          iconPath="/icons/maincard-earned.svg"
        >
          <span className="text-[#D9D9D9] text-[0.825rem] font-bold">
            {totalRewardsPaid ? (
              <BigIntDisplay
                value={totalRewardsPaid as bigint}
                decimals={18}
                precision={4}
              />
            ) : (
              0
            )}{" "}
            GHOST
          </span>
        </DetailCard>
      </div>

      <div className="flex gap-2">
        <Field className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            checked={enabled}
            onChange={setEnabled}
            className="group data-[checked]:bg-gradient-to-r data-[checked]:from-[#84ADFF] data-[checked]:to-[#2169F5] size-5 rounded-[8px] bg-white/10 p-1 ring-1 ring-white/15 ring-inset data-[checked]:bg-white flex items-center justify-center"
          >
            <Image
              src="/icons/check.svg"
              alt="check"
              width="20"
              height="20"
              className="hidden group-data-[checked]:block"
            />
          </Checkbox>
        </Field>
        <span className="text-[0.875rem] text-[#FFFFFF6E]">
          I agree to the{" "}
          <Link
            href="/terms-conditions"
            className="underline hover:text-[#FFFFFF]/70"
          >
            Terms and Conditions
          </Link>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          className="primary-button"
          disabled={!enabled}
          onClick={onStake}
        >
          Stake
        </button>
      </div>
    </div>
  );
}

function DetailCard({
  title,
  iconPath,
  children,
}: {
  title: string;
  iconPath: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-block block-border rounded-[12px] p-2.5">
      <div className="flex gap-2.5">
        <Image src={iconPath} width={16} height={16} alt={title} />
        <span className="text-[#FFFFFF43] text-[0.825rem]">{title}</span>
      </div>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}
