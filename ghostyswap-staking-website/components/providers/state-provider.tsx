"use client";

import { store } from "@/lib/features/store";
import type React from "react";
import { Provider } from "react-redux";

export default function StateProvider({
	children,
}: { children: React.ReactNode }) {
	return <Provider store={store}>{children}</Provider>;
}
