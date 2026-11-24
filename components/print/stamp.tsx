import { cn } from "@/lib/utils";

type StampProps = {
  children?: React.ReactNode;
  /** Tilt in degrees, so a row of stamps doesn't look machine-placed. */
  tilt?: number;
  className?: string;
};

/**
 * The one mark used for anything that isn't decided yet: an orange
 * label pressed on slightly crooked. Styled by `.stamp` in globals.css.
 */
export function Stamp({
  children = "To be announced",
  tilt = -2,
  className,
}: StampProps) {
  return (
    <span
      className={cn("stamp", className)}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {children}
    </span>
  );
}
