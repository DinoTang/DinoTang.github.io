"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Item {
  id: string;
  title: string;
}

export function Contents({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = items.filter((item) => (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.3);
      setActive((atEnd ? items.at(-1) : (passed.at(-1) ?? items[0]))?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  const list = (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            onClick={() => details.current?.removeAttribute("open")}
            className="block border-l-2 border-line py-2 pl-4 text-[15px] leading-snug text-ink-2 transition-colors duration-200 hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <nav aria-label="On this page" className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto lg:block">
        {list}
      </nav>
      <details ref={details} className="group rounded-lg border border-line bg-card lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180" aria-hidden />
        </summary>
        <nav aria-label="On this page" className="px-4 pb-4">
          {list}
        </nav>
      </details>
    </>
  );
}
