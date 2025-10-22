"use client";

import { useState } from "react";
import MainCard from "@/components/staking/main-card";
import StakingForm from "@/components/staking/staking-form";

export default function MainCardWorkflow() {
    const [state, setState] = useState("initial");

    const handleStake = () => {
        setState("staking");
    };
    return (
        <div>
            {state === "initial" && <MainCard onStake={handleStake} />}
            {state === "staking" && <StakingForm />}
        </div>
    );
}
