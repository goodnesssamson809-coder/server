import { useState, useEffect } from "react";
import {
    Field,
    Input,
    Label,
    Tab,
    TabGroup,
    TabList,
    TabPanel,
    TabPanels,
} from "@headlessui/react";
import { toast } from "react-toastify";
import { withAccount } from "@/lib/hocs/with-account";
import { StakingFormProps } from "@/types";

const StakingForm = ({ account }: StakingFormProps) => (
    <div className="bg-block block-border rounded-2xl p-4 w-full max-w-[376px] flex flex-col gap-6 py-8">
        <TabGroup className="w-full">
            <TabList className="bg-[#FFFFFF08] px-1.5 py-1 grid grid-cols-2 block-border rounded-lg">
                <Tab className="data-[selected]:blue-gradient rounded-lg py-1.5 px-4">
                    3 Months
                </Tab>
                <Tab className="data-[selected]:blue-gradient rounded-lg">6 Months</Tab>
            </TabList>
            <TabPanels className="mt-6"></TabPanels>
        </TabGroup>
    </div>
);

export default withAccount(StakingForm);