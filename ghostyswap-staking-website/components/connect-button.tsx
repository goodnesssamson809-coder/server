"use client";

import { ConnectKitButton } from "connectkit";
import Image from "next/image";

export function ConnectButton() {
	return (
		<ConnectKitButton.Custom>
			{({ isConnected, show, truncatedAddress, ensName }) => {
				return (
					<button
						onClick={show}
						type="button"
						className="rounded-[10px] px-4 py-2 sm:py-3 border border-[#FFFFFF24] bg-[#FFFFFF11] flex items-center gap-3 text-[#FFFFFF]"
					>
						<Image
							src="/icons/wallet.svg"
							width={24}
							height={24}
							alt="wallet"
						/>
						{isConnected ? truncatedAddress : "Connect Wallet"}
					</button>
				);
			}}
		</ConnectKitButton.Custom>
	);
}
