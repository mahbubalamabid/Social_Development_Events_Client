"use client";

import { Mail } from "lucide-react";

export default function NewsletterSection() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 sm:p-12 dark:border-emerald-800/60 dark:bg-gradient-to-br dark:from-[#07221c] dark:to-[#0f172a]">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Mail className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2
            id="newsletter-heading"
            className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl"
          >
            Stay Updated on Local Initiatives
          </h2>
          <p className="mt-3 text-base leading-relaxed text-base-content/75">
            Subscribe to our newsletter for weekly highlights of upcoming
            cleanup drives, plantation campaigns, and relief efforts in your
            neighborhood.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              className="input input-bordered w-full bg-base-100 sm:max-w-xs"
            />
            <button
              type="submit"
              className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
