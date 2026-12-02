import { profile } from "../data/profile";

/** Brand mark: a terminal prompt chip plus `luis.delaTorre()`. Designed for dark (sunset) backgrounds. */
export function Logo({ size = "md" }: { size?: "sm" | "md" }) {
  const chip = size === "sm" ? "size-7 rounded-md text-xs" : "size-8 rounded-lg text-[13px] sm:size-9 sm:text-[15px]";
  const text = size === "sm" ? "text-sm" : "text-[15px] sm:text-base";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="sr-only">{profile.shortName}</span>
      <span aria-hidden="true" className={`grid flex-none place-items-center bg-white font-mono font-bold text-blue ${chip}`}>
        <span>
          &gt;<span className="text-coral">_</span>
        </span>
      </span>
      <span aria-hidden="true" className={`font-mono font-bold whitespace-nowrap ${text}`}>
        <span className="text-peach">luis</span>.delaTorre()
        <span className="logo-cursor" />
      </span>
    </span>
  );
}
