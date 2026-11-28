import { cn } from "@/lib/utils";
import React from "react";

interface ReusableComponentProps {
  children: React.ReactNode;
  className?: string;
}

export default function ReusableComponent({
  children,
  className,
}: ReusableComponentProps) {
  return (
    <div
      className={cn(
        "w-1/2 h-auto min-h-0 gap-2 flex flex-col justify-start bg-zinc-200/80 backdrop-blur-2xl dark:bg-zinc-800/40 rounded-2xl p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
