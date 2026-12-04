"use client";

import { useState } from "react";

const services = [
  "Home cleaning",
  "Meal preparation",
  "Gardening",
  "Laundry at home",
  "Events assistance",
];

const inputStyle =
  "mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20";

export default function RequestForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    console.log("Service request:", data); // later: send this to the Django backend
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-white p-8 text-center">
        <div className="text-5xl">✅</div>
        <h2 className="mt-4 text-2xl font-semibold">Thank you!</h2>
        <p className="mt-2 text-text-secondary">
          We have received your request. A Melodigos team member will contact
          you soon to confirm the details.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 font-semibold text-secondary hover:underline"
        >
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-border bg-white p-6 md:p-8"
    >
      <div>
        <label htmlFor="name" className="font-medium">
          Full name
        </label>
        <input id="name" name="name" type="text" required className={inputStyle} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-medium">
            Phone number
          </label>
          <input id="phone" name="phone" type="tel" required className={inputStyle} />
        </div>
        <div>
          <label htmlFor="email" className="font-medium">
            Email <span className="text-text-secondary">(optional)</span>
          </label>
          <input id="email" name="email" type="email" className={inputStyle} />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="font-medium">
          Service needed
        </label>
        <select id="service" name="service" required defaultValue="" className={inputStyle}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="location" className="font-medium">
          Location (area or address)
        </label>
        <input id="location" name="location" type="text" required className={inputStyle} />
      </div>

      <div>
        <label htmlFor="date" className="font-medium">
          Preferred date
        </label>
        <input id="date" name="date" type="date" required className={inputStyle} />
      </div>

      <div>
        <label htmlFor="notes" className="font-medium">
          Anything else we should know?{" "}
          <span className="text-text-secondary">(optional)</span>
        </label>
        <textarea id="notes" name="notes" rows={4} className={inputStyle} />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-accent px-8 py-3 font-semibold text-primary"
      >
        Send request
      </button>
    </form>
  );
}