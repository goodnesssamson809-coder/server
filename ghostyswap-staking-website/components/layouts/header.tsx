"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { Transition } from "@headlessui/react";
import NavItem from "@/components/nav-item";
import { ConnectButton } from "@/components/connect-button";
import { siteConfig } from "@/configs";

export default function Header() {
    return (
        <header className="lg:hidden container py-3 relative z-50">
            <div className="flex justify-between items-center border-b border-[#FFFFFF09] pb-3">
                <Link href="/">
                    <Image src="/logo.png" alt="logo" width={40} height={40} />
                </Link>

                <div className="flex gap-4 items-center">
                    <ConnectButton />
                    <MenuDropdown />
                </div>
            </div>
        </header>
    );
}

function MenuDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement | null>(null);

    const handleOpen = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            buttonRef.current?.setAttribute("data-active", "");
        }
        if (isOpen) {
            buttonRef.current?.removeAttribute("data-active");
        }
    };

    return (
        <div>
            <button
                id="menu-button"
                type="button"
                ref={buttonRef}
                className="group lg:hidden outline-transparent-button !p-0 size-10 flex items-center justify-center"
                onClick={handleOpen}
            >
                <Image
                    src="/icons/menu.svg"
                    alt="bell"
                    width={24}
                    height={24}
                    className="group-data-[active]:hidden"
                />
                <Image
                    className="hidden group-data-[active]:block"
                    src="/icons/x.svg"
                    width={24}
                    height={24}
                    alt="Menu"
                />
            </button>
            <Transition
                show={isOpen}
                enter="transition ease-out duration-75"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
            >
                <div className="rounded-bl-[24px] rounded-br-[24px] bg-block backdrop-blur-sm w-full mx-6 box-border p-2 absolute top-[100%] left-0 ml-0 flex flex-col gap-1">
                    <div onClick={handleOpen}>
                        <NavItem
                            href="/"
                            icon={
                                <Image
                                    src="/icons/staking.svg"
                                    height="24"
                                    width="24"
                                    alt="Staking"
                                />
                            }
                        >
                            Staking
                        </NavItem>
                    </div>
                    <div onClick={handleOpen}>
                        <NavItem
                            href="/portfolio"
                            icon={
                                <Image
                                    src="/icons/portfolio.svg"
                                    height="24"
                                    width="24"
                                    alt="Portfolio"
                                />
                            }
                        >
                            Portfilio
                        </NavItem>
                    </div>
                    <hr className="border-[#FFFFFF17]" />
                    <div onClick={handleOpen}>
                        <NavItem
                            target="_blank"
                            href={siteConfig.links.swap}
                            icon={
                                <Image
                                    src="/icons/swap.svg"
                                    height="24"
                                    width="24"
                                    alt="Swap"
                                />
                            }
                        >
                            Swap
                        </NavItem>
                    </div>
                </div>
            </Transition>
        </div>
    );
}
