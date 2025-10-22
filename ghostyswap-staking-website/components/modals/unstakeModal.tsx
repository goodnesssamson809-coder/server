"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { closeUnstakeModal } from "@/lib/features/modals/unstake-modal-slice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/store-hooks";
import { requestStakingRefresh } from "@/lib/features/staking/staking-slice";
import ModalContainer from "@/components/modals/modal-container";
import Loader from "@/components/loader";

async function useUnStake(depositId: bigint) {
    return true;
}

export default function UnstakeModal() {
    const [isLoading, setIsLoading] = useState(false);

    const dispatch = useAppDispatch();

    const state = useAppSelector((state) => state.unstakeModalSlice);

    const handleClose = () => {
        dispatch(closeUnstakeModal());
    };

    const handleWithdraw = async () => {
        try {
            setIsLoading(true);

            const unStakeTxn = await useUnStake(BigInt(state.selectedRow.id));

            if (unStakeTxn) {
                toast.success("Transaction succeeded!");
                dispatch(requestStakingRefresh());
            } else {
                toast.error("Transaction failed.");
            }
        } catch (error) {
            console.log(error);
            toast.error("Transaction failed.");
        } finally {
            setIsLoading(false);
            dispatch(closeUnstakeModal());
        }
    };

    return (
        <ModalContainer
            isOpen={state.isOpen}
            className="flex flex-col gap-8 w-[min(100%,612px)]"
        >
            <div className="flex justify-between items-center">
                <span className="font-semibold text-[1.5rem]">
                    Your Options to Unstake!
                </span>
                <button type="button" onClick={handleClose}>
                    <Image src="/icons/close.svg" alt="close" width={24} height={24} />
                </button>
            </div>
            <div>
                <p className="mb-6">Unstaking Early?</p>
                <p className="mb-6">
                    If you are choosing to unstake your $GHOST tokens before the end of the
                    agreed staking period, please be aware of the following conditions:
                </p>
                <p className="mb-6">
                    Early Unstake Penalty: A 20% penalty fee will be applied to the $GHOST
                    tokens being unstaked.
                </p>
                <p className="mb-6">
                    No Rewards: You will forfeit any staking rewards that would have been
                    earned during the staking period.
                </p>
            </div>

            <div className="grid gap-4 place-items-center">
                <button
                    type="button"
                    className={`flex justify-center items-center outline-button w-full text-[0.75rem] lg:text-[1rem] transition hover:opacity-70 ${isLoading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
                        }`}
                    onClick={handleWithdraw}
                    disabled={isLoading}
                >
                    {isLoading ? <Loader /> : "Withdraw Now"}
                </button>
            </div>
        </ModalContainer>
    );
}
