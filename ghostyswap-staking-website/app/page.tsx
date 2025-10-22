import { ConnectButton } from "@/components/connect-button";
import Workflow from "@/components/staking/workflow";

export default function IndexPage() {
  return (
    <main className="container flex items-center justify-center relative">
      <div className="absolute right-[16px] top-[25px] hidden lg:block">
        <ConnectButton />
      </div>
      <Workflow />
    </main>
  );
}
