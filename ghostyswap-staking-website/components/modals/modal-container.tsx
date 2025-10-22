import { Transition } from "@headlessui/react";
import type React from "react";

export default function ModalContainer({
    children,
    isOpen,
    className,
}: { children: React.ReactNode; isOpen: boolean; className?: string }) {
    return (
        <Transition
            appear
            show={isOpen}
            as="div"
            className="fixed inset-0 p-6 z-50 flex items-center justify-center bg-[#00070D64]"
        >
            <div
                className={`bg-[#151E25] gradient-border rounded-[20px] p-8 ${className}`}
            >
                {children}
            </div>
        </Transition>
    );
}
