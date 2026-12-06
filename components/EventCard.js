"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Tag } from "lucide-react";

export default function EventCard({ event, href, badgeLabel }) {
  const [imgError, setImgError] = useState(false);

  const imageSrc =
    !imgError && event.thumbnailUrl
      ? event.thumbnailUrl
      : "/gallery/tree-plantation.jpg";

  const targetHref = href || `/upcoming-events/${event._id}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
      <img
        src={imageSrc}
        alt={event.title}
        onError={() => setImgError(true)}
        className="aspect-video w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
            <Tag className="h-3 w-3" aria-hidden="true" />
            {event.eventType}
          </span>
          {badgeLabel && (
            <span className="inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-900/60 dark:text-teal-200">
              {badgeLabel}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-base-content">{event.title}</h3>

        <div className="mt-3 space-y-1.5 text-sm text-base-content/75">
          <p className="flex items-center gap-2">
            <MapPin
              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span>{event.location}</span>
          </p>
          <p className="flex items-center gap-2">
            <Calendar
              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span>{event.eventDate}</span>
          </p>
        </div>

        <footer className="mt-auto pt-5">
          <Link
            href={targetHref}
            className="btn btn-sm w-full border-0 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            View Event
          </Link>
        </footer>
      </div>
    </article>
  );
}
