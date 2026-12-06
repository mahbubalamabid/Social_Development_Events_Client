"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EventCard from "./EventCard";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export default function RecentEventsSection() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchRecentEvents() {
      try {
        const res = await fetch(`${SERVER_URL}/api/events/recent`);
        if (!res.ok) {
          throw new Error("Could not load upcoming events.");
        }
        const data = await res.json();
        if (active) {
          setEvents(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not connect to the events server.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchRecentEvents();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-labelledby="recent-events-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2
            id="recent-events-heading"
            className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl"
          >
            Recent Upcoming Events
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-base-content/75">
            Join the next community-led social initiatives happening soon near
            you.
          </p>
        </div>

        <Link
          href="/upcoming-events"
          className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
        >
          <span>See All Events</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 p-4"
            >
              <div className="aspect-video w-full animate-pulse rounded-xl bg-base-300" />
              <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-base-300" />
              <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-base-300" />
              <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-base-300" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-base-300 bg-base-200/60 p-8 text-center">
          <p className="text-base font-medium text-base-content">
            Unable to load recent upcoming events right now.
          </p>
          <p className="mt-1 text-sm text-base-content/70">
            Make sure the backend server is running to display live events from
            the database.
          </p>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-200/60 p-8 text-center">
          <p className="text-base font-medium text-base-content">
            No upcoming events have been added yet.
          </p>
          <p className="mt-1 text-sm text-base-content/70">
            Events created through the Create Event page will automatically
            appear here.
          </p>
          <div className="mt-4">
            <Link
              href="/create-event"
              className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              Create an Event
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}
