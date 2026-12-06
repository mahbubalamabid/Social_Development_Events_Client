"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  Calendar,
  CalendarPlus,
  MapPin,
  Pencil,
  Tag,
  Trash2,
} from "lucide-react";
import { authClient, useSession } from "../lib/auth-client";
import {
  getTomorrowDateString,
  validateEventField,
  validateEventForm,
} from "../lib/eventValidation";
import EventFormFields from "./EventFormFields";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

const EMPTY_FORM = {
  title: "",
  eventType: "",
  thumbnailUrl: "",
  location: "",
  eventDate: "",
  description: "",
};

const EMPTY_TOUCHED = {
  title: false,
  eventType: false,
  thumbnailUrl: false,
  location: false,
  eventDate: false,
  description: false,
};

export default function ManageEventsList() {
  const { data: session } = useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [failedImages, setFailedImages] = useState({});

  const [editingId, setEditingId] = useState("");
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState(EMPTY_TOUCHED);
  const [isUpdating, setIsUpdating] = useState(false);

  const [deletingEvent, setDeletingEvent] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const updateDialogRef = useRef(null);
  const deleteDialogRef = useRef(null);
  const updateFormRef = useRef(null);
  const minDate = getTomorrowDateString();

  useEffect(() => {
    let active = true;

    async function fetchMyEvents() {
      if (!session?.user) return;
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();
        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication token missing. Please log in again.");
        }

        const res = await fetch(`${SERVER_URL}/api/my-events`, {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || "Failed to load your events.");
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

    fetchMyEvents();
    return () => {
      active = false;
    };
  }, [session?.user]);

  const openUpdateModal = (eventItem) => {
    setEditingId(eventItem._id);
    setValues({
      title: eventItem.title || "",
      eventType: eventItem.eventType || "",
      thumbnailUrl: eventItem.thumbnailUrl || "",
      location: eventItem.location || "",
      eventDate: eventItem.eventDate || "",
      description: eventItem.description || "",
    });
    setErrors(EMPTY_FORM);
    setTouched(EMPTY_TOUCHED);
    updateDialogRef.current?.showModal();
  };

  const closeUpdateModal = () => {
    updateDialogRef.current?.close();
    setEditingId("");
  };

  const openDeleteModal = (eventItem) => {
    setDeletingEvent(eventItem);
    deleteDialogRef.current?.showModal();
  };

  const closeDeleteModal = () => {
    deleteDialogRef.current?.close();
    setDeletingEvent(null);
  };

  const handleBlur = (field, value) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateEventField(field, value),
    }));
  };

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));

    if (touched[field] && errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateEventField(field, value),
      }));
    }
  };

  const handleSelectChange = (value) => {
    setValues((prev) => ({ ...prev, eventType: value }));
    setTouched((prev) => ({ ...prev, eventType: true }));
    setErrors((prev) => ({
      ...prev,
      eventType: validateEventField("eventType", value),
    }));
  };

  const handleUpdateSubmit = async (event) => {
    event.preventDefault();

    const { errors: nextErrors, firstInvalidField } = validateEventForm(values);
    setTouched({
      title: true,
      eventType: true,
      thumbnailUrl: true,
      location: true,
      eventDate: true,
      description: true,
    });
    setErrors(nextErrors);

    if (firstInvalidField) {
      toast.error(nextErrors[firstInvalidField]);
      updateFormRef.current?.elements?.[firstInvalidField]?.focus();
      return;
    }

    setIsUpdating(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session has expired. Please log in again.");
        setIsUpdating(false);
        return;
      }

      const res = await fetch(`${SERVER_URL}/api/events/${editingId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({
          title: values.title.trim(),
          eventType: values.eventType.trim(),
          thumbnailUrl: values.thumbnailUrl.trim(),
          location: values.location.trim(),
          eventDate: values.eventDate,
          description: values.description.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to update event.");
        setIsUpdating(false);
        return;
      }

      setEvents((prev) =>
        prev.map((item) => (item._id === editingId ? data.event : item))
      );
      toast.success("Event updated successfully!");
      closeUpdateModal();
    } catch {
      toast.error("Could not connect to the server. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingEvent?._id) return;

    setIsDeleting(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session has expired. Please log in again.");
        setIsDeleting(false);
        return;
      }

      const res = await fetch(
        `${SERVER_URL}/api/events/${deletingEvent._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        }
      );

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || "Failed to delete event.");
        setIsDeleting(false);
        return;
      }

      setEvents((prev) =>
        prev.filter((item) => item._id !== deletingEvent._id)
      );
      toast.success("Event deleted successfully!");
      closeDeleteModal();
    } catch {
      toast.error("Could not connect to the server. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
            Manage Events
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-base-content/75">
            View, update, or delete the social service events you have created.
          </p>
        </div>

        <Link
          href="/create-event"
          className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          <span>Create New Event</span>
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
            You haven&apos;t created any events yet.
          </p>
          <p className="mt-2 text-sm text-base-content/75">
            Create a new community initiative to start organizing volunteers.
          </p>
          <div className="mt-5">
            <Link
              href="/create-event"
              className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              Create Event
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((eventItem) => {
            const imgSrc =
              !failedImages[eventItem._id] && eventItem.thumbnailUrl
                ? eventItem.thumbnailUrl
                : "/gallery/tree-plantation.jpg";

            return (
              <article
                key={eventItem._id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
              >
                <img
                  src={imgSrc}
                  alt={eventItem.title}
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [eventItem._id]: true,
                    }))
                  }
                  className="aspect-video w-full object-cover"
                />

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      {eventItem.eventType}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-base-content">
                    {eventItem.title}
                  </h2>

                  <div className="mt-3 space-y-1.5 text-sm text-base-content/75">
                    <p className="flex items-center gap-2">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{eventItem.location}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar
                        className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{eventItem.eventDate}</span>
                    </p>
                  </div>

                  <footer className="mt-auto flex flex-wrap gap-2 pt-5">
                    <button
                      type="button"
                      onClick={() => openUpdateModal(eventItem)}
                      className="btn btn-sm flex-1 border-0 bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Update</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDeleteModal(eventItem)}
                      className="btn btn-sm btn-outline flex-1 border-error text-error hover:bg-error hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <dialog
        ref={updateDialogRef}
        aria-labelledby="update-dialog-title"
        className="m-auto w-[min(92vw,40rem)] rounded-2xl border border-base-300 bg-base-100 p-6 text-base-content shadow-xl dark:border-slate-700 dark:bg-[#111827]"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h1
            id="update-dialog-title"
            className="text-xl font-bold tracking-tight"
          >
            Update Event
          </h1>
          <button
            type="button"
            onClick={closeUpdateModal}
            className="btn btn-ghost btn-sm"
          >
            Close
          </button>
        </div>

        <form
          ref={updateFormRef}
          onSubmit={handleUpdateSubmit}
          noValidate
          className="space-y-4"
        >
          <EventFormFields
            values={values}
            errors={errors}
            minDate={minDate}
            idPrefix="update-event"
            onChange={handleChange}
            onBlur={handleBlur}
            onSelectChange={handleSelectChange}
          />

          <div className="flex flex-wrap justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeUpdateModal}
              className="btn btn-outline btn-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {isUpdating ? (
                <span className="loading loading-spinner loading-xs" />
              ) : null}
              <span>{isUpdating ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </form>
      </dialog>

      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-dialog-title"
        className="m-auto w-[min(92vw,28rem)] rounded-2xl border border-base-300 bg-base-100 p-6 text-base-content shadow-xl dark:border-slate-700 dark:bg-[#111827]"
      >
        <h1
          id="delete-dialog-title"
          className="text-xl font-bold tracking-tight"
        >
          Delete Event
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-base-content/80">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-base-content">
            {deletingEvent?.title}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={closeDeleteModal}
            className="btn btn-outline btn-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={handleConfirmDelete}
            className="btn btn-sm border-0 bg-error text-white hover:bg-error/90"
          >
            {isDeleting ? (
              <span className="loading loading-spinner loading-xs" />
            ) : null}
            <span>{isDeleting ? "Deleting..." : "Confirm Delete"}</span>
          </button>
        </div>
      </dialog>
    </section>
  );
}
