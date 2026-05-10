"use client";

import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
      className="rounded-md bg-amber-400 px-3 py-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
