"use client";

import { X } from "lucide-react";
import dynamic from "next/dynamic";
import { startTransition, useEffect, useRef, useState } from "react";
import { WauKid } from "./art/WauKid";

const load = () => import("./ChatPanel");
const ChatPanel = dynamic(() => load().then((m) => m.ChatPanel));

const ASK = "rantau:ask";
/** Opens the chat and asks it something, e.g. from the search window. */
export const askAssistant = (text: string) => window.dispatchEvent(new CustomEvent(ASK, { detail: { text } }));

const HELLO = "rt-hello";
const saidHello = () => {
  try {
    return sessionStorage.getItem(HELLO) !== null;
  } catch {
    return false;
  }
};
const rememberHello = () => {
  try {
    sessionStorage.setItem(HELLO, "1");
  } catch {
    // private browsing: it may say hello again
  }
};

/** The chat button, Bunga flying a wau, with a hello once per visit. The window behind it is downloaded the first time it is needed. */
export function Chat({ ai }: { ai: boolean }) {
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<{ id: number; text: string } | null>(null);
  const [hello, setHello] = useState(false);
  const bubble = useRef<HTMLButtonElement>(null);

  const endHello = () => {
    rememberHello();
    setHello(false);
  };
  const show = () => {
    endHello();
    startTransition(() => {
      setStarted(true);
      setOpen(true);
    });
  };

  useEffect(() => {
    if (saidHello()) return;
    // wait until the welcome screen has gone, say hello, then step back after a while
    let seconds = 0;
    const id = window.setInterval(() => {
      if (document.hidden || document.documentElement.classList.contains("intro-on")) return;
      seconds++;
      if (saidHello()) window.clearInterval(id);
      else if (seconds === 2) setHello(true);
      else if (seconds === 14) {
        rememberHello();
        setHello(false);
        window.clearInterval(id);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let id = 0;
    const onAsk = (event: Event) => {
      const text = (event as CustomEvent<{ text?: string }>).detail?.text ?? "";
      rememberHello();
      setHello(false);
      startTransition(() => {
        setStarted(true);
        setOpen(true);
        if (text) setAsked({ id: ++id, text });
      });
    };
    window.addEventListener(ASK, onAsk);
    return () => window.removeEventListener(ASK, onAsk);
  }, []);

  return (
    <>
      <div className={`pointer-events-none fixed right-3 bottom-3 z-40 items-end gap-2 sm:right-5 sm:bottom-5 ${open ? "hidden" : "flex"}`}>
        {hello ? (
          <div className="kid-hello pointer-events-auto relative mb-9 flex items-start rounded-2xl bg-white text-navy shadow-[0_18px_40px_-14px_rgb(11_16_51/0.6)] ring-1 ring-navy/10 sm:mb-12">
            <button type="button" onClick={show} className="rounded-2xl py-3 pl-4 text-left leading-snug">
              <span className="block font-display text-lg font-semibold">Hi, I&apos;m Bunga!</span>
              <span className="block text-sm text-muted">Your assistant. Tap me to ask anything.</span>
            </button>
            <button type="button" onClick={endHello} className="grid size-11 flex-none place-items-center rounded-full text-muted hover:text-navy" aria-label="Dismiss message">
              <X className="size-4" />
            </button>
            <span aria-hidden="true" className="absolute -right-1.5 bottom-5 size-4 rotate-45 bg-white" />
          </div>
        ) : null}
        <button
          ref={bubble}
          type="button"
          onClick={show}
          onPointerEnter={load}
          onFocus={load}
          aria-label="Chat with Bunga, the Rantau UK assistant"
          aria-haspopup="dialog"
          aria-expanded={open}
          className="kid-button pointer-events-auto relative h-[6.875rem] w-[5.5rem] flex-none sm:h-[8.75rem] sm:w-28"
        >
          <WauKid />
          <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 mx-auto w-fit rounded-full bg-hibiscus px-3 py-0.5 text-xs font-extrabold text-mist ring-2 ring-mist sm:text-sm">
            Chat
          </span>
        </button>
      </div>
      {started ? (
        <ChatPanel
          ai={ai}
          open={open}
          asked={asked}
          onClose={() => {
            setOpen(false);
            // the bubble is hidden until this update is on screen
            requestAnimationFrame(() => bubble.current?.focus({ preventScroll: true }));
          }}
        />
      ) : null}
    </>
  );
}
