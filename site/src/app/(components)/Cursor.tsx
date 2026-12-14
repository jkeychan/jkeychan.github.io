export type CursorProps = { className?: string };

export function Cursor({ className = "" }: CursorProps) {
  return (
    <span
      aria-hidden="true"
      className={`cursor-blink inline-block w-[8px] h-[13px] bg-terminal-cyan align-middle ${className}`}
    />
  );
}
