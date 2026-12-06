export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Relief",
  "Awareness",
];

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getTomorrowDateString() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function validateEventField(field, value) {
  const trimmed = typeof value === "string" ? value.trim() : "";

  if (field === "title") {
    if (!trimmed) return "Event title is required.";
    if (trimmed.length < 3) return "Title must be at least 3 characters long.";
    return "";
  }

  if (field === "description") {
    if (!trimmed) return "Event description is required.";
    if (trimmed.length < 10) {
      return "Description must be at least 10 characters long.";
    }
    return "";
  }

  if (field === "eventType") {
    if (!trimmed) return "Please select an event type.";
    return "";
  }

  if (field === "thumbnailUrl") {
    if (!trimmed) return "Thumbnail image URL is required.";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return "Thumbnail URL must start with http:// or https://.";
      }
    } catch {
      return "Please enter a valid image URL (for example, https://example.com/event.jpg).";
    }
    return "";
  }

  if (field === "location") {
    if (!trimmed) return "Event location is required.";
    return "";
  }

  if (field === "eventDate") {
    if (!trimmed) return "Event date is required.";
    if (trimmed <= getTodayDateString()) {
      return "Event date must be in the future. Past dates are not allowed.";
    }
    return "";
  }

  return "";
}

export function validateEventForm(values) {
  const fields = [
    "title",
    "eventType",
    "thumbnailUrl",
    "location",
    "eventDate",
    "description",
  ];
  const errors = {};
  let firstInvalidField = "";

  for (const field of fields) {
    const message = validateEventField(field, values[field]);
    errors[field] = message;
    if (message && !firstInvalidField) {
      firstInvalidField = field;
    }
  }

  return { errors, firstInvalidField };
}
