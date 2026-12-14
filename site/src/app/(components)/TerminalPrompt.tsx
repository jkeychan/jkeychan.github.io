import type { ReactNode } from "react";

export type TerminalPromptProps = {
  path: string;
  cmd?: string;
  className?: string;
  children?: ReactNode;
};

export function TerminalPrompt({ path, cmd, className, children }: TerminalPromptProps) {
  return (
    <div className={className}>
      <span className="text-terminal-cyan">jeff@terminal</span>
      <span className="text-terminal-cyan-35">:</span>
      <span className="text-[rgba(0,229,229,0.5)]">{path}</span>
      <span className="text-terminal-cyan-35"> $ </span>
      {cmd && <span className="text-terminal-cyan">{cmd}</span>}
      {children}
    </div>
  );
}
