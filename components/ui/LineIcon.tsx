/**
 * Line icons (home v3): one 24px grid, 1.5 stroke, round caps, currentColor.
 * Decorative only (aria-hidden): the text next to each icon carries the meaning.
 */
export type LineIconName =
  | "pin"
  | "clock"
  | "shield"
  | "calendar"
  | "users"
  | "bag"
  | "phone"
  | "star"
  | "car"
  | "plane"
  | "route"
  | "mail"
  | "check"
  | "file"
  | "award"
  | "chat";

const PATHS: Record<LineIconName, string> = {
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13.5V12l3 2",
  shield: "M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Zm-3.2 9 2.2 2.2 4.2-4.4",
  calendar: "M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4",
  users:
    "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.8.7 3 2.6 3 5.2",
  bag: "M5 8h14v12H5zM9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M9 12v4M15 12v4",
  phone:
    "M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2C10.4 18.9 5.1 13.6 4.6 5.7a2 2 0 0 1 2-2.2Z",
  star: "m12 3.8 2.5 5.1 5.6.8-4 4 1 5.6-5.1-2.7-5 2.7 1-5.6-4.1-4 5.6-.8L12 3.8Z",
  car: "M4 16.5V12l2-5h12l2 5v4.5M4 16.5h16M4 16.5V19h3v-2.5M17 16.5V19h3v-2.5M3 11h2M19 11h2M7.5 13.5h1M15.5 13.5h1",
  plane: "m3 13 7-1.5L14.5 4h2l-2 7.5L20 10l1 1.5-6 3.5-2 6h-2l1-5.5-6.5 1L3 13Z",
  route: "M6 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 16.5h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16",
  mail: "M3.5 6.5h17v11h-17zM4 7l8 6 8-6",
  check: "m5 12.5 4.5 4.5L19 7.5",
  file: "M6.5 3.5h7l4 4v13h-11zM13.5 3.5v4h4M9 12h6M9 15.5h6",
  award: "M12 15a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM8.6 13.8 7.5 21l4.5-2.5 4.5 2.5-1.1-7.2",
  chat: "M4.5 5.5h15v10h-8l-4.5 3.5v-3.5h-2.5z",
};

export default function LineIcon({
  name,
  size = 20,
  className,
}: {
  name: LineIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
