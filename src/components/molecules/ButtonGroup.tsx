import type { ReactNode } from "react";

export default function ButtonGroup({ children }: { children: ReactNode }) {
  return <div className="flex w-full justify-end gap-2">{children}</div>;
}
