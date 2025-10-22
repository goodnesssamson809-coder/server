import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/configs";
import NavItem from "@/components/nav-item";

export default function Sidebar() {
    return (
        <div id="sidebar" className="block-border w-full">
            <Link href="/">
                <Image src="/logo.png" alt="Logo" width={65} height={65} />
            </Link>
            <nav>
                <ul className="flex flex-col gap-2">
                    <li>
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
                    </li>
                    <li>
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
                    </li>
                    <li>
                        <hr className="border-[#FFFFFF17]" />
                    </li>                    
                    <li>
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
                    </li>
                </ul>
            </nav>
        </div>
    );
}
