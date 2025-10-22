import Link from "next/link";
import Image from "next/image";
import { PageTitleProps } from "@/types";

export default function PageTitle({ title, backTo }: PageTitleProps) {
    return (
        <div className="flex items-center gap-3 pb-8 lg:py-8">
            {backTo && (
                <Link href={backTo}>
                    <Image src="/icons/back.svg" width={24} height={24} alt="back" />
                </Link>
            )}
            <h1 className="text-[#FFFFFF] text-[1.5rem] font-semibold">{title}</h1>
        </div>
    );
}
