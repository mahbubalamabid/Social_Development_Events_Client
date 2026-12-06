"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PlusCircle, Search } from "lucide-react";
import { EVENT_TYPES } from "../lib/eventValidation";
import EventCard from "./EventCard";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

const CATEGORY_TABS = ["All", ...EVENT_TYPES];

export default function UpcomingEventsList() {
  const [events, setEvents] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEvents() {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (selectedType !== "All") {
          params.set("type", selectedType);
        }
        if (debouncedSearch) {
          params.set("search", debouncedSearch);
        }

        const queryString = params.toString();
        const url = queryString
          ? `${SERVER_URL}/api/events?${queryString}`
          : `${SERVER_URL}/api/events`;

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error("Could not load upcoming events.");
        }
        const data = await res.json();
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not connect to the events server.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEvents();
    return () => controller.abort();
  }, [selectedType, debouncedSearch]);

  const hasActiveFilters = selectedType !== "All" || debouncedSearch !== "";

  const handleResetFilters = () => {
    setSelectedType("All");
    setSearchTerm("");
    setDebouncedSearch("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-base-300 pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
            Upcoming Events
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-base-content/75">
            Discover upcoming social development and volunteer initiatives near
            you. Past events are automatically excluded so you can focus on
            active drives.
          </p>
        </div>

        <Link
          href="/create-event"
          className="btn shrink-0 border-0 bg-emerald-600 text-white hover:bg-emerald-700"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          <span>Create Event</span>
        </Link>
      </div>

      <search className="my-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter events by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORY_TABS.map((type) => {
            const isActive = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedType(type)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-base-300 bg-base-100 text-base-content/80 hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#111827] dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="upcoming-events-search" className="sr-only">
            Search events or areas
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-base-content/50"
            aria-hidden="true"
          />
          <input
            id="upcoming-events-search"
            name="search"
            type="search"
            spellCheck={false}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search events or areas..."
            className="input input-bordered w-full rounded-full pl-10 text-sm"
          />
        </div>
      </search>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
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
          <p className="mt-1 text-sm text-base-content/70">
            Please ensure the backend server is running and try refreshing.
          </p>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-200/60 p-10 text-center">
          <p className="text-lg font-semibold text-base-content">
            {hasActiveFilters
              ? "No matching upcoming events found."
              : "No upcoming events found."}
          </p>
          <p className="mt-2 text-sm text-base-content/75">
            {hasActiveFilters
              ? "Try choosing a different category or searching with another keyword."
              : "Be the first to organize a community service event in your area."}
          </p>
          <div className="mt-5 flex justify-center gap-3">
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn btn-outline btn-sm border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white dark:border-emerald-400 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
              >
                Reset Filters
              </button>
            ) : (
              <Link
                href="/create-event"
                className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Create Event
              </Link>
            )}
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
