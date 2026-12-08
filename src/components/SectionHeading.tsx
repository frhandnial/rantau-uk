import type { ReactNode } from "react";

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  align = "left",
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {children ? <div className="mt-5 text-lg leading-relaxed opacity-90">{children}</div> : null}
    </header>
  );
}
