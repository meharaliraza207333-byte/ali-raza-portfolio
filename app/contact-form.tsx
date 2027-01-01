"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { email } from "./projects";

function draft(data: FormData) {
  const subject = "Portfolio inquiry from " + String(data.get("name")).trim();
  const body = [data.get("message"), "", data.get("name"), data.get("email")].join("\n");
  return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const [emailDraft, setEmailDraft] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (state === "sending") return;
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    if (!name || !message) {
      const field = form.elements.namedItem(!name ? "name" : "message") as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity("Please add some text here.");
      field.reportValidity();
      return;
    }
    data.set("name", name);
    data.set("message", message);
    setState("sending");

    try {
      const result = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (!result.ok) throw new Error("Basin did not accept the submission");
      form.reset();
      setState("sent");
    } catch {
      setEmailDraft(draft(data));
      setState("failed");
    }
  }

  return (
    <form action="https://usebasin.com/f/a88d52a0a69b" method="POST" onSubmit={submit} onInput={e => {
      (e.target as HTMLInputElement).setCustomValidity("");
      if (state !== "sending") {
        setEmailDraft("");
        setState("idle");
      }
    }}>
      <fieldset disabled={state === "sending"}>
        <label>Your name<input name="name" required maxLength={90} autoComplete="name" placeholder="Full name" /></label>
        <label>Email address<input type="email" name="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" /></label>
        <label>Project details<textarea name="message" required maxLength={4000} rows={5} placeholder="What would you like to build?" /></label>
        <button className="btn primary" type="submit">
          {state === "sending" ? <>Sending… <LoaderCircle /></> : <>Send message <ArrowUpRight /></>}
        </button>
      </fieldset>
      <div role="status">
        {state === "sent" && "Thanks for getting in touch. Your message was sent."}
        {state === "failed" && <>Couldn’t confirm delivery. Try again or <a href={emailDraft}>open your email app</a>.</>}
      </div>
    </form>
  );
}
