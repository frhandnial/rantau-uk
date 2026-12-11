"use client";

import { SendHorizontal, X } from "lucide-react";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { answer, type ChatButton } from "@/lib/assistant";
import { KidFace } from "./art/WauKid";
import { TargetLink } from "./TargetLink";

type Line = { id: number; from: "you" | "bot"; text: string; buttons?: ChatButton[] };

const CHIPS = ["How much are tickets?", "When is the festival?", "How do I join?", "Ada makanan apa?"];

/** Plain text with **bold** and "- " lists. */
function Rich({ text }: { text: string }) {
  const bold = (line: string): ReactNode => line.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
  const blocks: { list: boolean; lines: string[] }[] = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const list = /^\s*[-*•]\s+/.test(line);
    const last = blocks.at(-1);
    const content = line.replace(/^\s*[-*•]\s+/, "");
    if (list && last?.list) last.lines.push(content);
    else blocks.push({ list, lines: [content] });
  }
  return (
    <div className="grid gap-2">
      {blocks.map((b, i) =>
        b.list ? (
          <ul key={i} className="grid list-disc gap-1 pl-5 marker:text-hibiscus">
            {b.lines.map((line, j) => (
              <li key={j}>{bold(line)}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{bold(b.lines[0])}</p>
        ),
      )}
    </div>
  );
}

async function askAi(lines: Line[]): Promise<string | null> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: lines.slice(-8).map((l) => ({ role: l.from === "you" ? "user" : "assistant", content: l.text })) }),
      signal: AbortSignal.timeout(18_000),
    });
    const data = await response.json();
    return response.ok && typeof data.reply === "string" ? data.reply : null;
  } catch {
    return null;
  }
}

export function ChatPanel({ ai, open, asked, onClose }: { ai: boolean; open: boolean; asked: { id: number; text: string } | null; onClose: () => void }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const history = useRef<Line[]>([]);
  const busy = useRef(false);
  const lastAsked = useRef(0);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const ask = useCallback(
    async (question: string) => {
      const text = question.trim().slice(0, 500);
      if (!text || busy.current) return;
      busy.current = true;
      const add = (line: Omit<Line, "id">) => {
        history.current = [...history.current, { ...line, id: history.current.length }];
        setLines(history.current);
      };
      add({ from: "you", text });
      setWaiting(true);
      const builtIn = answer(text);
      // a short pause, so the reply is noticed as a reply
      const aiText = ai ? await askAi(history.current) : await new Promise<null>((done) => setTimeout(() => done(null), 450));
      add({ from: "bot", text: aiText ?? builtIn.text, buttons: builtIn.buttons });
      setWaiting(false);
      busy.current = false;
    },
    [ai],
  );

  // a question sent over from the search window
  useEffect(() => {
    if (!asked || asked.id === lastAsked.current) return;
    lastAsked.current = asked.id;
    void ask(asked.text);
  }, [asked, ask]);

  useEffect(() => {
    // on touch screens, focusing the box would throw the keyboard over the greeting
    if (open && window.matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const el = log.current;
    if (!el) return;
    const newest = el.querySelector<HTMLElement>("[data-newest]");
    // show a long reply from its start, not its end
    el.scrollTo({ top: waiting || !newest ? el.scrollHeight : Math.max(0, newest.offsetTop - 70) });
  }, [lines, waiting, open]);

  // on a phone the chat covers the page, so step aside when a button goes somewhere
  const onGo = () => {
    if (window.matchMedia("(max-width: 639px)").matches) onClose();
  };

  return (
    <section
      role="dialog"
      aria-label="Bunga, the Rantau UK assistant"
      hidden={!open}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className="chat-panel fixed inset-0 z-[60] flex flex-col overflow-hidden bg-cream text-navy shadow-2xl ring-1 ring-navy/15 sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(38rem,calc(100dvh-9rem))] sm:w-[24rem] sm:rounded-[1.75rem]"
    >
      <header className="night relative flex items-center gap-3 bg-navy px-4 py-3.5 text-mist">
        <div className="songket-tile absolute inset-0 opacity-40" aria-hidden="true" />
        <KidFace className="relative size-12 flex-none ring-2 ring-sun" />
        <div className="relative min-w-0 flex-1 leading-tight">
          <p className="font-display text-lg font-semibold">Bunga</p>
          <p className="text-xs text-haze">{ai ? "AI assistant" : "Automatic helper"} · English or Bahasa Melayu</p>
        </div>
        <button type="button" onClick={onClose} className="relative grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close chat">
          <X className="size-5" />
        </button>
      </header>

      <div ref={log} className="relative flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 text-[0.95rem] leading-relaxed" aria-live="polite">
        <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm ring-1 ring-navy/5">
          <p>
            <strong>Hi, I&apos;m Bunga, your assistant!</strong> Ask me about Festival Rantau, tickets, joining or the people behind Rantau UK.
          </p>
          <p lang="ms" className="mt-1 text-muted">
            Boleh tanya dalam Bahasa Melayu juga.
          </p>
        </div>
        {lines.map((line, i) =>
          line.from === "you" ? (
            <p key={line.id} className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-navy px-4 py-2.5 [overflow-wrap:anywhere] text-mist">
              <span className="sr-only">You: </span>
              {line.text}
            </p>
          ) : (
            <div key={line.id} data-newest={i === lines.length - 1 ? "" : undefined} className="max-w-[88%] rounded-2xl rounded-tl-md bg-white px-4 py-3 [overflow-wrap:anywhere] shadow-sm ring-1 ring-navy/5">
              <Rich text={line.text} />
              {line.buttons?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {line.buttons.map((b) => (
                    <TargetLink key={b.label} target={b.target} onGo={onGo} className="inline-flex min-h-9 items-center rounded-full bg-sun px-3.5 py-1.5 text-left text-sm font-bold hover:bg-sun-soft">
                      {b.label}
                    </TargetLink>
                  ))}
                </div>
              ) : null}
            </div>
          ),
        )}
        {waiting ? (
          <p className="chat-dots flex w-fit gap-1.5 rounded-2xl rounded-tl-md bg-white px-4 py-4 shadow-sm ring-1 ring-navy/5">
            <span className="sr-only">Writing a reply</span>
            <i />
            <i />
            <i />
          </p>
        ) : null}
        {!lines.length ? (
          <div className="mt-1 flex flex-wrap gap-2">
            {CHIPS.map((chip) => (
              <button key={chip} type="button" onClick={() => void ask(chip)} className="min-h-10 rounded-full border border-navy/20 bg-white px-4 py-2 text-sm font-semibold hover:border-navy hover:bg-sand">
                {chip}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="border-t border-navy/10 bg-white p-3">
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (busy.current) return;
            void ask(draft);
            setDraft("");
          }}
        >
          <input
            ref={input}
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={500}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Type your question"
            aria-label="Your question"
            className="min-h-11 min-w-0 flex-1 rounded-full border border-navy/20 bg-cream px-4 text-base"
          />
          <button type="submit" disabled={waiting || !draft.trim()} className="grid size-11 flex-none place-items-center rounded-full bg-hibiscus text-mist hover:bg-hibiscus-deep disabled:opacity-40" aria-label="Send">
            <SendHorizontal className="size-5" />
          </button>
        </form>
        <p className="mt-2 text-center text-xs text-muted">Demo. Chats aren&apos;t saved. Please don&apos;t share personal details.</p>
      </div>
    </section>
  );
}
