"use client";

import type { ReactNode } from "react";
import type { Target } from "@/lib/search";
import { showProgrammeDay } from "./festival-widgets";
import { openForm } from "./forms";

/** A link to a place on the page, or a button that opens one of the demo forms. */
export function TargetLink({ target, className, onGo, children }: { target: Target; className: string; onGo: () => void; children: ReactNode }) {
  if ("form" in target) {
    return (
      <button
        type="button"
        data-go
        className={className}
        onClick={() => {
          onGo();
          openForm(target.form);
        }}
      >
        {children}
      </button>
    );
  }
  return (
    <a
      href={`#${target.id}`}
      data-go
      className={className}
      onClick={() => {
        if (target.day !== undefined) showProgrammeDay(target.day);
        onGo();
      }}
    >
      {children}
    </a>
  );
}
