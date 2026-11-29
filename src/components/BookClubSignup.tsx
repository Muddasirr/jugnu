"use client";

import React, { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full border border-gray-300 rounded-[8px] px-4 h-12 text-base text-black bg-white focus:outline-none focus:border-[#AC1514] focus:ring-1 focus:ring-[#AC1514]";
const labelClass = "block text-sm font-semibold text-black mb-1.5";

export default function BookClubSignup() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/book-club-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again later.");
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again later.");
      setStatus("error");
    }
  };

  return (
    <section id="signup" className="bg-[#AC1514]/5 border border-[#AC1514]/15 rounded-2xl p-6 md:p-10">
      <h2 className="text-3xl md:text-3xl font-extrabold">
        Sign <span className="text-[#AC1514]">up</span>
      </h2>
      <p className="mt-2 mb-8 text-base md:text-lg text-black">
        Fill in your details to join Jugnu Reads. We&apos;ll be in touch with the next book and discussion date.
      </p>

      {status === "success" ? (
        <div className="bg-white border border-green-200 rounded-xl p-6 text-center" role="status">
          <p className="text-xl font-bold text-black">Thank you for signing up!</p>
          <p className="mt-2 text-gray-700">We&apos;ve received your details and will reach out to you soon.</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 text-[#AC1514] font-semibold underline"
          >
            Sign up someone else
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label htmlFor="bc-fullName" className={labelClass}>Full name</label>
            <input id="bc-fullName" name="fullName" required maxLength={200} autoComplete="name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="bc-email" className={labelClass}>Email</label>
            <input id="bc-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
          </div>
          <div>
            <label htmlFor="bc-whatsapp" className={labelClass}>WhatsApp number</label>
            <input id="bc-whatsapp" name="whatsapp" type="tel" required maxLength={30} autoComplete="tel" placeholder="e.g. 0300-1234567" className={inputClass} />
          </div>
          <div>
            <label htmlFor="bc-city" className={labelClass}>City</label>
            <input id="bc-city" name="city" required maxLength={100} autoComplete="address-level2" className={inputClass} />
          </div>
          <div>
            <label htmlFor="bc-country" className={labelClass}>Country</label>
            <input id="bc-country" name="country" required maxLength={100} autoComplete="country-name" defaultValue="Pakistan" className={inputClass} />
          </div>
          <div>
            <label htmlFor="bc-gender" className={labelClass}>Gender</label>
            <select id="bc-gender" name="gender" required defaultValue="" className={inputClass}>
              <option value="" disabled>Select</option>
              <option>Female</option>
              <option>Male</option>
              <option>Non-binary</option>
              <option>Prefer not to say</option>
            </select>
          </div>
          <div>
            <label htmlFor="bc-age" className={labelClass}>Age</label>
            <input id="bc-age" name="age" type="number" required min={13} max={120} inputMode="numeric" className={inputClass} />
          </div>

          {/* Honeypot for bots: hidden from people and screen readers */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-[#AC1514] text-white px-10 h-12 rounded-[8px] text-sm font-bold uppercase tracking-wider hover:bg-[#8B0E0E] transition-all disabled:opacity-60 w-full sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Join Jugnu Reads"}
            </button>
            {status === "error" && (
              <p className="text-[#AC1514] text-sm font-medium" role="alert">{error}</p>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
