import Image from "next/image";
import { withAccount } from "@/lib/hocs/with-account";
import { BigIntDisplay } from "@/components/big-int-display";
import { ghostAddress, ghostABI } from "@/lib/contracts";
import { useReadContract } from "wagmi";
import { Address } from "viem";

function BalanceCard({ account }: { account: Address }) {
  const { data: balance, status } = useReadContract({
    address: ghostAddress,
    abi: ghostABI,
    functionName: "balanceOf",
    args: [account],
  });

  return (
    <div className="rounded-[20px] p-6 bg-gradient-to-br from-[#84ADFF] to-[#2169F5] flex items-center justify-between relative">
      <div>
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="logo" width={40} height={40} />
          <span className="text-[1.75rem] font-semibold relative z-10">
            {balance ? (
              <BigIntDisplay
                value={balance as bigint}
                decimals={18}
                precision={4}
              />
            ) : (
              0
            )}
          </span>
        </div>

        <span className="font-semibold text-[0.825rem] mt-3 block">
          YOUR BALANCE
        </span>
      </div>

      <Image
        src="/lock.png"
        alt="logo"
        width={79}
        height={110}
        className="absolute right-6"
      />
    </div>
  );
}

export default withAccount(BalanceCard);
