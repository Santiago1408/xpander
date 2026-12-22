import type { ReactNode } from "react";

// The panel stays light whatever scheme the visitor chose for the store.
export default function AdminThemeLayout({ children }: { children: ReactNode }) {
  return <div className="flex min-h-full flex-1 flex-col bg-white text-ink" data-theme="light">{children}</div>;
}
