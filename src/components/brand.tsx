import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M24 4C13 4 4 13 4 24s9 20 20 20 20-9 20-20"
        stroke="#F7941D"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M44 24c0-6.5-2.9-12.3-7.5-16.2"
        stroke="#F7941D"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path d="M26 8L15 26h8l-3 14 15-20h-9l3-12z" fill="#F7941D" />
    </svg>
  );
}

export function Brand({
  className,
  markClassName = "h-8 w-8",
  wordClassName = "text-[21px]",
}: {
  className?: string;
  markClassName?: string;
  wordClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark className={markClassName} />
      <span
        className={cn(
          "font-semibold leading-none tracking-[-0.04em]",
          wordClassName,
        )}
      >
        AE<span className="text-[#F7941D]">E</span>S
      </span>
    </span>
  );
}
