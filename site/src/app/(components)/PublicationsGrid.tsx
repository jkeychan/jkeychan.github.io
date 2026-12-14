"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Publication } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { PublicationsTerminal } from "./PublicationsTerminal";

const PAGE_SIZE = 12;

export type PublicationsGridProps = {
  publications: Publication[];
};

export function PublicationsGrid({ publications }: PublicationsGridProps) {
  const [terminalDone, setTerminalDone] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const handleTerminalDone = useCallback(() => setTerminalDone(true), []);
  const loadMore = useCallback(
    () => setVisibleCount((prev) => prev + PAGE_SIZE),
    [],
  );

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "1000px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore]);

  const visibleItems = publications.slice(0, visibleCount);

  return (
    <>
      {/* Terminal extraction animation — stays visible */}
      <div className="mx-auto max-w-5xl">
        <PublicationsTerminal
          total={publications.length}
          onDone={handleTerminalDone}
        />
      </div>

      {/* Grid — staggered fade-in after terminal completes */}
      {terminalDone && (
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleItems.map((p, i) => (
            <div
              key={p.title}
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: `${(i % PAGE_SIZE) * 60}ms`, animationFillMode: "forwards" }}
            >
              <ProjectCard {...p} />
            </div>
          ))}
        </div>
      )}

      {/* Load more */}
      {visibleCount < publications.length && (
        <div className="mx-auto max-w-5xl mt-12 pt-6 border-t border-[rgba(0,229,229,0.08)] flex items-center gap-6">
          <button
            onClick={loadMore}
            aria-label="Load more publications"
            className="bg-transparent text-terminal-cyan text-[11px] tracking-[2px] uppercase px-5 py-2.5 border border-[rgba(0,229,229,0.3)] hover:border-[rgba(0,229,229,0.5)] transition-colors"
          >
            Load more
          </button>
          <span className="text-[11px] text-[rgba(0,229,229,0.25)] tracking-[1px]">
            Showing {visibleItems.length} of {publications.length}
          </span>
        </div>
      )}

      <div ref={sentinelRef} className="h-10" />
    </>
  );
}
