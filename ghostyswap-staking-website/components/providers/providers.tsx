"use client";

import type { ReactNode } from "react";
import { QueryClientProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { WagmiProvider } from "@/components/providers/wagmi-provider";
import StateProvider from "@/components/providers/state-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
      <StateProvider>
        <QueryClientProvider>
          <WagmiProvider>{children}</WagmiProvider>
        </QueryClientProvider>
      </StateProvider>
    </ThemeProvider>
  );
}
