"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Section = { id: string; label: string };

export function Sidebar({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: 0,
      },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside className="sticky top-10 hidden h-fit w-56 shrink-0 lg:block">
      <div className="flex items-center gap-2 pb-4">
        <Image
          src="/icon.png"
          alt=""
          width={24}
          height={24}
          className="rounded"
        />
        <span className="text-sm font-bold tracking-tight text-amber-700">
          ZeeZ SMP Guide
        </span>
      </div>
      <nav className="flex flex-col border-l border-amber-400/20 text-sm">
        {sections.map((s) => {
          const isActive = s.id === active;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={isActive ? "true" : undefined}
              className={
                "relative -ml-px py-1.5 pl-3 transition-colors " +
                (isActive
                  ? "border-l-2 border-amber-400 font-semibold text-amber-300"
                  : "border-l-2 border-transparent text-zinc-500 hover:text-amber-300")
              }
            >
              {s.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
