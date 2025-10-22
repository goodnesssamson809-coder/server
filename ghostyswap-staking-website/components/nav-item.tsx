"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type React from "react";

type NavItemProps = {
  target?: string;
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
};

export default function NavItem({
  target,
  href,
  children,
  icon,
}: NavItemProps) {
  const path = usePathname();

  const isOnHref =
    path === href ||
    path.split("/").find((i) => {
      i === href;
    }) !== undefined;

  return (
    <Link
      target={target}
      href={href}
      className={`p-[10px] rounded-lg flex items-center gap-[14px] transition-all ease-in-out duration-200 bg-transparent
			hover:bg-[#84ADFF80]
			${isOnHref && "bg-gradient-to-r from-[#84ADFF] to-[#2169F5] font-semibold"}`}
    >
      {icon}
      {children}
    </Link>
  );
}
