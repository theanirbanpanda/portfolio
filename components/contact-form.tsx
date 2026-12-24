"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { SendIcon } from "./icons";

export function ContactForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent("Hello Anirban — from your portfolio");
    const body = encodeURIComponent(`${message}\n\n— ${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 flex flex-col text-left">
      <label htmlFor="sender-email" className="sr-only">
        Your email
      </label>
      <input
        id="sender-email"
        type="email"
        name="senderEmail"
        required
        maxLength={500}
        placeholder="Your email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="h-14 rounded-lg border border-ink/10 bg-surface px-4 text-ink shadow-sm outline-none transition-colors placeholder:text-muted focus:border-cobalt/60"
      />
      <label htmlFor="sender-message" className="sr-only">
        Your message
      </label>
      <textarea
        id="sender-message"
        name="message"
        required
        maxLength={5000}
        placeholder="Your message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="my-3 h-52 rounded-lg border border-ink/10 bg-surface p-4 text-ink shadow-sm outline-none transition-colors placeholder:text-muted focus:border-cobalt/60"
      />
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="submit"
          className="group flex h-12 w-32 items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-paper shadow-sm outline-none transition-all hover:scale-105 hover:bg-ink/90 focus:scale-105 active:scale-100"
        >
          Submit
          <SendIcon className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        Opens your email app with the message ready to send.
      </p>
    </form>
  );
}
