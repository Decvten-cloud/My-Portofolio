"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject"));
    const body = `${data.get("message")}\n\n${data.get("name")}`.replace(/\r?\n/g, "\r\n");

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Finish sending it in your email app. Nothing opened? Copy my address instead.");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("Email address copied.");
    } catch {
      setStatus(`Couldn't copy it. My address is ${profile.email}`);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-meta">
        <span>
          to: <span className="text-cyan">{profile.email}</span>
        </span>
        <span>response: within 24h</span>
      </div>

      <label className="form-field">
        <span>Name</span>
        <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
      </label>
      <label className="form-field">
        <span>Subject</span>
        <input name="subject" type="text" required placeholder="Project inquiry / Collaboration" />
      </label>
      <label className="form-field">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project, timeline, and goals..."
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Send message
        </button>
        <button type="button" className="btn" onClick={copyEmail}>
          Copy email
        </button>
      </div>
      <p className="form-status" role="status">
        {status || "Sending opens your email app with this message filled in."}
      </p>
    </form>
  );
}
