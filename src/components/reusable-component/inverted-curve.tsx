import { cn } from "@/lib/utils";
import "@/app/clip.css";

interface IntvertedCurveProps {
  children: React.ReactNode;
  className?: string;
}

export default function IntvertedCurve({
  children,
  className,
}: IntvertedCurveProps) {
  return (
    <div
      className={cn(
        "absolute  bottom-0 right-0  text-center inverted-curve rounded-tl-[16px] font-excon text-[15.5px] bg-[#F4F4F5] dark:bg-black p-2 w-40 h-10 font-semibold text-zinc-900 dark:text-zinc-100 ",
        className,
      )}
    >
      {children}
    </div>
  );
}
