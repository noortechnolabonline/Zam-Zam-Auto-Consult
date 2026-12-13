export type IconName = "phone" | "mail" | "pin" | "truck" | "wrench" | "calc" | "doc" | "right" | "left" | "down" | "up" | "check" | "shield" | "clock" | "users" | "bank" | "gear" | "swap" | "chat" | "x";

export default function Icon({ name, className = "i" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
