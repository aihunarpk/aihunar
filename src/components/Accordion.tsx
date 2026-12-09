"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionEntry {
  id: string;
  trigger: React.ReactNode;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionEntry[];
  itemClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
  defaultOpenId?: string | null;
}

/** Accessible single-collapsible accordion matching the Radix UI style from the reference design. */
export function Accordion({
  items,
  itemClassName = "overflow-hidden rounded-2xl border border-border bg-white px-5",
  triggerClassName = "py-5",
  contentClassName = "pb-5",
  defaultOpenId = null,
}: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            data-state={isOpen ? "open" : "closed"}
            className={`${itemClassName} ${isOpen ? "ring-brand" : ""}`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 text-left transition-all ${triggerClassName}`}
              >
                <div className="min-w-0 flex-1">{item.trigger}</div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                role="region"
                className={`text-sm leading-relaxed text-muted-foreground ${contentClassName}`}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
