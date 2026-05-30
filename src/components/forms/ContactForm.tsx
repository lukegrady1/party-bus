"use client";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

interface FormState {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
}

export function ContactForm() {
  const [state, setState] = useState<FormState>({ status: "idle", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "submitting", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Honeypot check
    if (data.website) {
      setState({ status: "success", message: "Thank you! We'll be in touch soon." });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setState({ status: "success", message: "Request sent! We'll get back to you shortly." });
        form.reset();
      } else {
        const errorData = await res.json().catch(() => ({}));
        setState({ status: "error", message: errorData.error || "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", message: "Network error. Please try again." });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Honeypot */}
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Name</label>
        <input name="name" required className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" placeholder="John Doe" type="text" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Phone</label>
        <input name="phone" required className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" placeholder="(508) 000-0000" type="tel" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Email</label>
        <input name="email" required className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" placeholder="john@example.com" type="email" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Date of Event</label>
        <input name="date" className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" type="date" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Group Size</label>
        <input name="groupSize" className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" placeholder="Number of guests" type="number" />
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Occasion</label>
        <select name="occasion" className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors appearance-none">
          <option>Wedding</option>
          <option>Bachelor/Bachelorette</option>
          <option>Birthday</option>
          <option>Prom/School Event</option>
          <option>Corporate</option>
          <option>Other</option>
        </select>
      </div>
      <div className="md:col-span-2 flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Pickup Town</label>
        <input name="pickupTown" className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" placeholder="e.g. Hyannis, Provincetown" type="text" />
      </div>
      <div className="md:col-span-2 flex flex-col gap-2">
        <label className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Tell us more</label>
        <textarea name="message" className="bg-surface-dim border border-outline/20 rounded-lg p-3 text-on-surface focus:outline-none focus:border-primary-container transition-colors" placeholder="Any special requests or details about your route..." rows={4} />
      </div>

      {state.status === "success" && (
        <div className="md:col-span-2 bg-tertiary-container/20 border border-tertiary/30 rounded-lg p-4 text-tertiary">
          {state.message}
        </div>
      )}
      {state.status === "error" && (
        <div className="md:col-span-2 bg-error-container/20 border border-error/30 rounded-lg p-4 text-error">
          {state.message}
        </div>
      )}

      <div className="md:col-span-2 mt-4">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className={cn(
            "w-full md:w-auto px-10 py-4 bg-primary-container text-on-primary-container font-body font-bold rounded-full coral-glow transition-all active:scale-95 hover:opacity-90 text-sm uppercase tracking-wider",
            state.status === "submitting" && "opacity-50 cursor-not-allowed"
          )}
        >
          {state.status === "submitting" ? "Sending..." : "Book Your Ride"}
        </button>
      </div>
    </form>
  );
}
