import { ReactNode } from "react";

import { BrandBackground } from "./BrandBackground";

interface PhoneShellProps {
  header?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

/** Full-height, single-column phone layout with safe-area padding. */
export function PhoneShell({ header, children, footer }: PhoneShellProps) {
  return (
    <div className="relative min-h-dvh">
      <BrandBackground />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
        {header}
        <main className="flex flex-1 flex-col">{children}</main>
        {footer}
      </div>
    </div>
  );
}
