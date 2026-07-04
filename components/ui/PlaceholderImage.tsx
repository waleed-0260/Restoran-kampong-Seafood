import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  className?: string;
  aspectRatio?: "square" | "video" | "portrait" | "wide";
  label?: string;
}

const aspectClasses: Record<NonNullable<PlaceholderImageProps["aspectRatio"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
};

export function PlaceholderImage({
  className,
  aspectRatio = "video",
  label,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "w-full rounded-xl bg-gray-200 flex items-center justify-center text-gray-400 text-xs font-medium select-none",
        aspectClasses[aspectRatio],
        className
      )}
    >
      {label}
    </div>
  );
}
