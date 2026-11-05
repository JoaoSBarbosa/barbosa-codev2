import React from "react";

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      ↗
    </span>
  );
}

export function ArrowDown({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      ↓
    </span>
  );
}

export function ArrowUp({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      ↑
    </span>
  );
}

