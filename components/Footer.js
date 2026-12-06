import Link from "next/link";
import { HandHeart, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200 text-base-content dark:border-slate-800 dark:bg-[#060a12]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <HandHeart className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>SocialServe</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-base-content/75">
            A community-driven platform connecting volunteers to create, join,
            and track meaningful social service events across local neighborhoods.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-base-content/80">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-emerald-600 hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/upcoming-events"
                className="hover:text-emerald-600 hover:underline"
              >
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link
                href="/create-event"
                className="hover:text-emerald-600 hover:underline"
              >
                Create Event
              </Link>
            </li>
            <li>
              <Link
                href="/joined-events"
                className="hover:text-emerald-600 hover:underline"
              >
                Joined Events
              </Link>
            </li>
            <li>
              <Link
                href="/manage-events"
                className="hover:text-emerald-600 hover:underline"
              >
                Manage Events
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-base-content/80">
            Contact &amp; Community
          </h2>
          <ul className="space-y-2 text-sm text-base-content/80">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Mirpur 10, Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>support@socialserve.org</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>+880 1700-000000</span>
            </li>
          </ul>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SocialServe on X"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300 bg-base-100 text-base-content transition-colors hover:border-emerald-600 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SocialServe on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300 bg-base-100 text-base-content transition-colors hover:border-emerald-600 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SocialServe on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300 bg-base-100 text-base-content transition-colors hover:border-emerald-600 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-base-300 bg-base-300/40 px-4 py-4 text-center text-xs text-base-content/70 dark:border-slate-800 dark:bg-[#03060b]">
        <p>&copy; {new Date().getFullYear()} SocialServe. Built for local community impact.</p>
      </div>
    </footer>
  );
}
