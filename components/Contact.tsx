"use client";

import { useState } from "react";
import { faqs, personalInfo } from "@/lib/data";
import { Stretch, magnet } from "./fx";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const { default: emailjs } = await import("emailjs-com"); // only needed once someone sends
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string,
        Object.fromEntries(new FormData(form)) as Record<string, string>,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY as string,
      );
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("failed");
    }
  };

  const { social } = personalInfo;

  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2 className="sr-only">Let’s talk</h2>
        <div className="shout" aria-hidden="true">
          <Stretch text="LET’S TALK" className="talk" onView />
        </div>
        <div className="contact-grid">
          <address>
            <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}>{personalInfo.phone}</a>
            <span>{personalInfo.location}</span>
            <p className="links">
              <a href={social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            </p>
          </address>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required />
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} required />
            <button className="btn" disabled={status === "sending"} {...magnet}>
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p role="status">
              {status === "sent" && "Message sent."}
              {status === "failed" && `Message not sent. Email ${personalInfo.email} instead.`}
            </p>
          </form>
        </div>
        <div className="faq">
          <h3>Common questions</h3>
          {faqs.map((f) => (
            <details key={f.q} className="full">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </footer>
  );
}
