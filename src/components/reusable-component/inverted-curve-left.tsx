import "@/app/clip.css";
import { cn } from "@/lib/utils";
interface InvertCurveRightProps {
  children: React.ReactNode;
  className?: string;
}

export default function InvertCurveLeft({
  children,
  className,
}: InvertCurveRightProps) {
  return (
    <div
      className={cn(
        "absolute top-0 left-0 dark:bg-black bg-[#F4F4F5] rounded-br-[16px] text-center font-excon text-[15.5px] p-2 w-40 h-10 font-semibold inverted-curve-left text-black dark:text-white ",
        className,
      )}
    >
      {children}
    </div>
  );
}
