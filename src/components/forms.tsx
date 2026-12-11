"use client";

import { CircleCheck, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const FORMS = {
  member: {
    title: "Become a member",
    intro: "Free. Event updates and access to the welfare helpline.",
    detail: "Which chapter is closest to you?",
    message: "Anything you'd like us to know? (optional)",
    submit: "Join Rantau UK",
  },
  volunteer: {
    title: "Volunteer with us",
    intro: "Help at the festival, mentor a student or join the helpline rota.",
    detail: "Where would you like to help?",
    message: "Tell us a little about yourself (optional)",
    submit: "Sign me up",
  },
  stall: {
    title: "Apply for a stall",
    intro: "60 stalls planned for 2027 across Jalan Makan and the Pasar Malam.",
    detail: "Which chapter are you from?",
    message: "What would you sell? Nasi kandar, kuih, batik…",
    submit: "Send application",
  },
  affiliate: {
    title: "Affiliate your association",
    intro: "Campus or regional group? Join the network.",
    detail: "Which chapter would your association join?",
    message: "Association name and roughly how many members",
    submit: "Send request",
  },
  partner: {
    title: "Partner with us",
    intro: "Sponsor the festival or a community programme.",
    detail: "Which chapter are you closest to?",
    message: "What kind of partnership did you have in mind?",
    submit: "Get in touch",
  },
} as const;

export type FormKind = keyof typeof FORMS;
const EVENT = "rantau:open-form";

export const openForm = (kind: FormKind) => window.dispatchEvent(new CustomEvent(EVENT, { detail: { kind } }));

export function OpenFormButton({ kind, className = "btn btn-sun", children }: { kind: FormKind; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => openForm(kind)}
    >
      {children}
    </button>
  );
}

/** One pretend form for Join / Volunteer / Stall / Affiliate / Partner. Nothing is sent or stored. */
export function FormDialog({ chapters }: { chapters: string[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<FormKind>("member");
  const [sent, setSent] = useState(false);
  const form = FORMS[kind];

  useEffect(() => {
    const open = (event: Event) => {
      const next = (event as CustomEvent<{ kind?: FormKind }>).detail?.kind ?? "member";
      setKind(next in FORMS ? next : "member");
      setSent(false);
      ref.current?.showModal();
    };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="form-title"
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <div className="relative max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[1.75rem] bg-cream shadow-2xl">
        <div className="songket-band rounded-t-[1.75rem]" aria-hidden="true" />
        <button
          type="button"
          onClick={close}
          className="absolute top-8 right-4 grid size-11 place-items-center rounded-full bg-white text-navy shadow ring-1 ring-navy/10 hover:bg-sand"
          aria-label="Close form"
        >
          <X className="size-5" />
        </button>
        <div className="p-6 sm:p-8">
          {sent ? (
            <div className="py-6 text-center" role="status">
              <CircleCheck className="mx-auto size-14 text-leaf" strokeWidth={1.6} />
              <h2 id="form-title" className="mt-4 text-3xl font-semibold">
                Terima kasih!
              </h2>
              <p className="mt-3 text-muted">
                This is a demo site for a fictional organisation, so nothing was sent or saved. On the real site, this
                is where you would get a confirmation email.
              </p>
              <button type="button" className="btn btn-navy mt-6" onClick={close}>
                Back to the site
              </button>
            </div>
          ) : (
            <>
              <p className="eyebrow">Demo form</p>
              <h2 id="form-title" className="mt-2 pr-12 text-3xl font-semibold">
                {form.title}
              </h2>
              <p className="mt-2 text-muted">{form.intro}</p>
              <p className="mt-4 rounded-xl bg-sun/25 px-4 py-3 text-sm font-medium">
                Nothing you type here leaves this page. Please don&apos;t enter real personal details.
              </p>
              <form
                className="mt-6 grid gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  event.currentTarget.reset();
                  setSent(true);
                }}
              >
                <label className="grid gap-1.5 text-sm font-semibold">
                  Name
                  <input
                    required
                    name="demo-name"
                    autoComplete="off"
                    placeholder="e.g. Aina"
                    className="rounded-xl border border-navy/20 bg-white px-4 py-3 text-base font-normal outline-none focus-visible:border-navy"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">
                  Email
                  <input
                    required
                    type="email"
                    name="demo-email"
                    autoComplete="off"
                    placeholder="you@example.com"
                    className="rounded-xl border border-navy/20 bg-white px-4 py-3 text-base font-normal outline-none focus-visible:border-navy"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">
                  {form.detail}
                  {kind === "volunteer" ? (
                    <select name="demo-detail" className="rounded-xl border border-navy/20 bg-white px-4 py-3 text-base font-normal">
                      <option>Festival Rantau crew</option>
                      <option>Arrival Buddy mentor</option>
                      <option>Welfare helpline rota</option>
                    </select>
                  ) : (
                    <select name="demo-detail" className="rounded-xl border border-navy/20 bg-white px-4 py-3 text-base font-normal">
                      {chapters.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  )}
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">
                  {form.message}
                  <textarea
                    name="demo-message"
                    rows={3}
                    className="rounded-xl border border-navy/20 bg-white px-4 py-3 text-base font-normal"
                  />
                </label>
                <button type="submit" className="btn btn-navy mt-2 w-full">
                  {form.submit}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
