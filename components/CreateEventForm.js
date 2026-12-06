"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CalendarPlus } from "lucide-react";
import { authClient, useSession } from "../lib/auth-client";
import {
  getTomorrowDateString,
  validateEventField,
  validateEventForm,
} from "../lib/eventValidation";
import EventFormFields from "./EventFormFields";

const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

const INITIAL_VALUES = {
  title: "",
  eventType: "",
  thumbnailUrl: "",
  location: "",
  eventDate: "",
  description: "",
};

const INITIAL_TOUCHED = {
  title: false,
  eventType: false,
  thumbnailUrl: false,
  location: false,
  eventDate: false,
  description: false,
};

export default function CreateEventForm() {
  const router = useRouter();
  const { data: session } = useSession();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const minDate = getTomorrowDateString();
  const formRef = useRef(null);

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

  const handleSubmit = async (event) => {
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
      formRef.current?.elements?.[firstInvalidField]?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session has expired. Please log in again.");
        setIsSubmitting(false);
        return;
      }

      const response = await fetch(`${SERVER_URL}/api/events`, {
        method: "POST",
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
          creatorEmail: session?.user?.email,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Failed to create event.");
        setIsSubmitting(false);
        return;
      }

      toast.success("Event created successfully!");
      router.push("/upcoming-events");
      router.refresh();
    } catch {
      toast.error("Could not connect to the server. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8 dark:border-slate-700/80 dark:bg-[#111827]">
        <div className="mb-6">
          <h1
            id="create-event-heading"
            className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl"
          >
            Create Social Service Event
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-base-content/75">
            Share a community initiative so local volunteers can discover and
            join your event.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="create-event-heading"
          className="space-y-5"
        >
          <EventFormFields
            values={values}
            errors={errors}
            minDate={minDate}
            idPrefix="create-event"
            onChange={handleChange}
            onBlur={handleBlur}
            onSelectChange={handleSelectChange}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn w-full border-0 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {isSubmitting ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isSubmitting ? "Creating Event..." : "Create Event"}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
