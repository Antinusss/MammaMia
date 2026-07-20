import type { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="relative mx-auto h-[600px] w-[300px] rounded-[2.5rem] border-[10px] border-charcoal bg-charcoal shadow-2xl">
      <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-charcoal" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-warm-white">
        {children}
      </div>
    </div>
  );
}
