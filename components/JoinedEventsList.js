"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { authClient, useSession } from "../lib/auth-client";
import EventCard from "./EventCard";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export default function JoinedEventsList() {
  const { data: session } = useSession();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchJoinedEvents() {
      if (!session?.user) return;
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();
        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication token missing. Please log in again.");
        }

        const res = await fetch(`${SERVER_URL}/api/joined-events`, {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || "Could not load joined events.");
        }

        const data = await res.json();
        if (active) {
          setEvents(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not connect to the server.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchJoinedEvents();
    return () => {
      active = false;
    };
  }, [session?.user]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
            Joined Events
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-base-content/75">
            All social service events you have joined, sorted by event date.
          </p>
        </div>

        <Link
          href="/upcoming-events"
          className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Browse Events</span>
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
          <p className="text-base font-medium text-base-content">{error}</p>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-200/60 p-10 text-center">
          <p className="text-lg font-semibold text-base-content">
            You haven&apos;t joined any events yet.
          </p>
          <p className="mt-2 text-sm text-base-content/75">
            Explore upcoming community initiatives and join an event to track it
            here.
          </p>
          <div className="mt-5">
            <Link
              href="/upcoming-events"
              className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              Explore Upcoming Events
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((item) => (
            <EventCard
              key={item._id}
              event={item}
              href={`/upcoming-events/${item.eventId}`}
              badgeLabel="Joined"
            />
          ))}
        </div>
      )}
    </section>
  );
}

