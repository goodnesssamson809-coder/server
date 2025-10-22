import { ConnectButton } from "@/components/connect-button";
import * as React from "react";
import { Address } from "viem";
import { useAccount } from "wagmi";

export function withAccount<Props extends object>(
  WrappedComponent: React.ComponentType<Props & { account: Address }>
) {
  return (props: Props) => {
    const account = useAccount();

    if (account.address === undefined) {
      return (
        <div className="">
          <div className="rounded-[20px] p-6 bg-gradient-to-br from-[#84ADFF] to-[#2169F5] flex items-center justify-between">
            <div className="h-[165px] mx-auto">
              <span className="font-semibold text-[0.825rem] mt-3 pb-3 block">
                Connect your wallet to stake
              </span>

              <div className="mx-auto flex items-center justify-center mt-4">
                <ConnectButton />
              </div>
            </div>
          </div>
        </div>
      );
    }

    return <WrappedComponent {...props} account={account.address} />;
  };
}
