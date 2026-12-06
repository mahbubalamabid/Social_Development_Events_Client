"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  Tag,
  UserCheck,
} from "lucide-react";
import { authClient, useSession } from "../lib/auth-client";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export default function EventDetailsClient({ id }) {
  const router = useRouter();
  const { data: session } = useSession();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imgError, setImgError] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchEventDetails() {
      try {
        const res = await fetch(`${SERVER_URL}/api/events/${id}`);
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || "Event not found.");
        }
        const data = await res.json();
        if (active) {
          setEvent(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load event details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchEventDetails();
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    let active = true;

    async function checkJoinStatus() {
      if (!session?.user || !id) return;
      try {
        const { data: tokenData } = await authClient.token();
        if (!tokenData?.token) return;

        const res = await fetch(`${SERVER_URL}/api/joined-events/status/${id}`, {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          if (active) {
            setHasJoined(Boolean(data.joined));
          }
        }
      } catch {
        return;
      }
    }

    checkJoinStatus();
    return () => {
      active = false;
    };
  }, [session?.user, id]);

  const handleJoinEvent = async () => {
    if (!session?.user) {
      toast.error("Please log in to join this event.");
      router.push(`/login?redirect=/upcoming-events/${id}`);
      return;
    }

    setJoining(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session has expired. Please log in again.");
        setJoining(false);
        return;
      }

      const response = await fetch(`${SERVER_URL}/api/joined-events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({ eventId: id }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (response.status === 409) {
          setHasJoined(true);
        }
        toast.error(data.message || "Could not join event.");
        setJoining(false);
        return;
      }

      setHasJoined(true);
      toast.success("You have successfully joined this event!");
    } catch {
      toast.error("Could not connect to the server. Please try again.");
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 p-6">
          <div className="aspect-video w-full animate-pulse rounded-xl bg-base-300" />
          <div className="mt-6 h-8 w-2/3 animate-pulse rounded bg-base-300" />
          <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-base-300" />
          <div className="mt-6 h-24 w-full animate-pulse rounded bg-base-300" />
        </div>
      </section>
    );
  }

  if (error || !event) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-base-300 bg-base-200/60 p-8 text-center">
          <h1 className="text-2xl font-bold text-base-content">
            Event Not Found
          </h1>
          <p className="mt-2 text-sm text-base-content/75">
            {error || "The requested event could not be loaded."}
          </p>
          <div className="mt-5">
            <Link
              href="/upcoming-events"
              className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              Back to Upcoming Events
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const imageSrc =
    !imgError && event.thumbnailUrl
      ? event.thumbnailUrl
      : "/gallery/tree-plantation.jpg";

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/upcoming-events"
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Upcoming Events</span>
        </Link>
      </div>

      <article className="overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]">
        <img
          src={imageSrc}
          alt={event.title}
          onError={() => setImgError(true)}
          className="aspect-video w-full object-cover"
        />

        <div className="p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              {event.eventType}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
            {event.title}
          </h1>

          <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-base-300 bg-base-200/50 p-4 text-sm sm:grid-cols-3 dark:border-slate-700 dark:bg-[#0b1220]">
            <p className="flex items-center gap-2 text-base-content/85">
              <Calendar
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{event.eventDate}</span>
            </p>
            <p className="flex items-center gap-2 text-base-content/85">
              <MapPin
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{event.location}</span>
            </p>
            <p className="flex items-center gap-2 text-base-content/85">
              <Mail
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span className="truncate">{event.creatorEmail}</span>
            </p>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-base-content">
              About This Event
            </h2>
            <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-base-content/80">
              {event.description}
            </p>
          </div>

          <footer className="mt-8 flex flex-wrap items-center gap-4 border-t border-base-300 pt-6">
            {hasJoined ? (
              <button
                type="button"
                disabled
                className="btn border-0 bg-emerald-100 text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-200"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Already Joined</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleJoinEvent}
                disabled={joining}
                className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {joining ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{joining ? "Joining..." : "Join Event"}</span>
              </button>
            )}
          </footer>
        </div>
      </article>
    </section>
  );
}
