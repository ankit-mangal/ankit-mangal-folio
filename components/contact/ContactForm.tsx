"use client";

import { useState } from "react";
import { formEndpoint, topics } from "@/app/data/profile";
import Select from "@/components/ui/Select";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [topic, setTopic] = useState(topics[0]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get("message") ?? "").trim();

    if (message.length < 20) {
      setStatus({ kind: "error", message: "Add a little more detail so I can reply properly (20 characters minimum)." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setTopic(topics[0]);
      setStatus({ kind: "sent" });
    } catch {
      setStatus({
        kind: "error",
        message: "The message didn't go through. Try again, or email me directly using the address on the left.",
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-paper/75">
            Name
          </label>
          <input id="name" name="name" autoComplete="name" required className="field" disabled={sending} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-paper/75">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field"
            disabled={sending}
          />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-2 block text-sm text-paper/75">
          What do you need?
        </label>
        <Select id="topic" name="topic" value={topic} options={topics} onValueChange={setTopic} disabled={sending} />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-paper/75">
          About the project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={20}
          placeholder="What you're building, where it's stuck, and when you'd like to start."
          className="field resize-y"
          disabled={sending}
        />
      </div>

      {/* Honeypot: Formspree drops submissions that fill this in */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-wrap items-center gap-5 pt-1">
        <button
          type="submit"
          disabled={sending}
          className="rounded-full bg-accent px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="text-sm">
          {status.kind === "sent" && <span className="text-paper">Message sent. I&apos;ll be in touch soon.</span>}
          {status.kind === "error" && <span className="font-medium text-paper">{status.message}</span>}
        </p>
      </div>
    </form>
  );
}
