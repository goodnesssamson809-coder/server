import "./globals.css";
import "react-toastify/dist/ReactToastify.css";

import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ToastContainer } from "react-toastify";

import { Providers } from "@/components/providers/providers";
import Header from "@/components/layouts/header";
import Sidebar from "@/components/layouts/sidebar";
import UnstakeModal from "@/components/modals/unstakeModal";

const mainFont = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--poppins-font-family",
});

export const metadata: Metadata = {
  title:
    "Staking | Ghostswap.io - Transforming Crypto Transactions with Enhanced Privacy and Security",
  description:
    "Delve into Ghostswap.io, the innovative platform that prioritizes privacy and security in cryptocurrency transactions. With advanced cryptographic techniques and a seamless user experience, Ghostswap.io is setting new standards in digital finance. Join us to secure your crypto assets and ensure anonymous, secure exchanges.",
  keywords: [
    "Ghostswap.io",
    "Cryptocurrency",
    "Crypto privacy",
    "Crypto security",
    "Blockchain",
    "Anonymous transactions",
    "Digital finance",
    "Secure crypto exchange",
    "Cryptographic techniques",
    "Crypto investment",
    "Decentralized finance",
    "DeFi",
    "Privacy-focused crypto",
    "Secure blockchain platform",
  ],
  robots: "index, follow",
  icons: {
    icon: "",
    apple: "",
  },
  alternates: { canonical: "https://stake.ghostswap.io" },
  openGraph: {
    type: "website",
    url: "https://stake.ghostswap.io",
    title:
      "Staking | Ghostswap.io - Transforming Crypto Transactions with Enhanced Privacy and Security",
    description:
      "Delve into Ghostswap.io, the innovative platform that prioritizes privacy and security in cryptocurrency transactions. With advanced cryptographic techniques and a seamless user experience, Ghostswap.io is setting new standards in digital finance. Join us to secure your crypto assets and ensure anonymous, secure exchanges.",
    images: [
      {
        url: "",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Staking | Ghostswap.io - Transforming Crypto Transactions with Enhanced Privacy and Security",
    description:
      "Delve into Ghostswap.io, the innovative platform that prioritizes privacy and security in cryptocurrency transactions. With advanced cryptographic techniques and a seamless user experience, Ghostswap.io is setting new standards in digital finance. Join us to secure your crypto assets and ensure anonymous, secure exchanges.",
    images: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${mainFont.className} ${mainFont.variable}`}>
        <Providers>
          <div id="app">
            <Header />
            <Sidebar />
            {children}
            <UnstakeModal />
            <ToastContainer
              position="bottom-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
            />
          </div>
        </Providers>
      </body>
    </html>
  );
}
