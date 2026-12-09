"use client";

import { useState, type FormEvent } from "react";
import type { SiteContent } from "@/content/en";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full rounded-xl border border-mist/15 bg-dusk/70 px-4 py-3 text-mist placeholder:text-haze/60 focus:border-dawn focus:outline-none";

export function BookingForm({ t, email }: { t: SiteContent["book"]; email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="mt-8 rounded-xl border border-dawn/40 bg-dusk/60 px-5 py-4 text-mist">
        {t.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-haze">
          {t.fields.name}
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm text-haze">
          {t.fields.email}
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block text-sm text-haze">
        {t.fields.date}
        <input name="date" maxLength={100} className={field} />
      </label>
      <label className="block text-sm text-haze">
        {t.fields.message}
        <textarea name="message" required rows={5} maxLength={3000} className={field} />
      </label>

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-dawn px-7 py-3 font-semibold text-night transition-colors hover:bg-mist disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.submit}
      </button>

      {status === "error" && (
        <p role="alert" className="text-mist">
          {t.errorFallback}{" "}
          <a href={`mailto:${email}`} className="underline decoration-dawn underline-offset-4">
            {email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
