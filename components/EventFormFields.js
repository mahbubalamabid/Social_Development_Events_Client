"use client";

import { EVENT_TYPES } from "../lib/eventValidation";

export default function EventFormFields({
  values,
  errors,
  minDate,
  idPrefix,
  onChange,
  onBlur,
  onSelectChange,
}) {
  return (
    <>
      <div>
        <label
          htmlFor={`${idPrefix}-title`}
          className="mb-1.5 block text-sm font-medium text-base-content"
        >
          Event Title <span aria-hidden="true" className="text-error">*</span>
        </label>
        <input
          id={`${idPrefix}-title`}
          name="title"
          type="text"
          required
          enterKeyHint="next"
          value={values.title}
          onChange={(e) => onChange("title", e.target.value)}
          onBlur={(e) => onBlur("title", e.target.value)}
          aria-invalid={errors.title ? "true" : "false"}
          aria-describedby={errors.title ? `${idPrefix}-title-error` : undefined}
          placeholder="e.g., Winter Clothes Distribution – Mirpur 10"
          className={`input input-bordered w-full ${
            errors.title ? "input-error" : ""
          }`}
        />
        {errors.title && (
          <p id={`${idPrefix}-title-error`} className="mt-1.5 text-sm text-error">
            {errors.title}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-type`}
            className="mb-1.5 block text-sm font-medium text-base-content"
          >
            Event Type <span aria-hidden="true" className="text-error">*</span>
          </label>
          <select
            id={`${idPrefix}-type`}
            name="eventType"
            required
            value={values.eventType}
            onChange={(e) => onSelectChange(e.target.value)}
            onBlur={(e) => onBlur("eventType", e.target.value)}
            aria-invalid={errors.eventType ? "true" : "false"}
            aria-describedby={
              errors.eventType ? `${idPrefix}-type-error` : undefined
            }
            className={`select select-bordered w-full ${
              errors.eventType ? "select-error" : ""
            }`}
          >
            <option value="" disabled>
              Select event type...
            </option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p
              id={`${idPrefix}-type-error`}
              className="mt-1.5 text-sm text-error"
            >
              {errors.eventType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="mb-1 block text-sm font-medium text-base-content"
          >
            Event Date <span aria-hidden="true" className="text-error">*</span>
          </label>
          <p
            id={`${idPrefix}-date-hint`}
            className="mb-1.5 text-xs text-base-content/70"
          >
            Must be a future date (past dates are not allowed).
          </p>
          <input
            id={`${idPrefix}-date`}
            name="eventDate"
            type="date"
            required
            min={minDate}
            value={values.eventDate}
            onChange={(e) => onChange("eventDate", e.target.value)}
            onBlur={(e) => onBlur("eventDate", e.target.value)}
            aria-invalid={errors.eventDate ? "true" : "false"}
            aria-describedby={
              errors.eventDate
                ? `${idPrefix}-date-hint ${idPrefix}-date-error`
                : `${idPrefix}-date-hint`
            }
            className={`input input-bordered w-full ${
              errors.eventDate ? "input-error" : ""
            }`}
          />
          {errors.eventDate && (
            <p
              id={`${idPrefix}-date-error`}
              className="mt-1.5 text-sm text-error"
            >
              {errors.eventDate}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-location`}
            className="mb-1.5 block text-sm font-medium text-base-content"
          >
            Location <span aria-hidden="true" className="text-error">*</span>
          </label>
          <input
            id={`${idPrefix}-location`}
            name="location"
            type="text"
            required
            enterKeyHint="next"
            value={values.location}
            onChange={(e) => onChange("location", e.target.value)}
            onBlur={(e) => onBlur("location", e.target.value)}
            aria-invalid={errors.location ? "true" : "false"}
            aria-describedby={
              errors.location ? `${idPrefix}-location-error` : undefined
            }
            placeholder="e.g., Mirpur 10, Dhaka"
            className={`input input-bordered w-full ${
              errors.location ? "input-error" : ""
            }`}
          />
          {errors.location && (
            <p
              id={`${idPrefix}-location-error`}
              className="mt-1.5 text-sm text-error"
            >
              {errors.location}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-thumbnail`}
            className="mb-1.5 block text-sm font-medium text-base-content"
          >
            Thumbnail Image URL{" "}
            <span aria-hidden="true" className="text-error">*</span>
          </label>
          <input
            id={`${idPrefix}-thumbnail`}
            name="thumbnailUrl"
            type="url"
            required
            spellCheck={false}
            enterKeyHint="next"
            value={values.thumbnailUrl}
            onChange={(e) => onChange("thumbnailUrl", e.target.value)}
            onBlur={(e) => onBlur("thumbnailUrl", e.target.value)}
            aria-invalid={errors.thumbnailUrl ? "true" : "false"}
            aria-describedby={
              errors.thumbnailUrl ? `${idPrefix}-thumbnail-error` : undefined
            }
            placeholder="https://example.com/event-cover.jpg"
            className={`input input-bordered w-full ${
              errors.thumbnailUrl ? "input-error" : ""
            }`}
          />
          {errors.thumbnailUrl && (
            <p
              id={`${idPrefix}-thumbnail-error`}
              className="mt-1.5 text-sm text-error"
            >
              {errors.thumbnailUrl}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-description`}
          className="mb-1.5 block text-sm font-medium text-base-content"
        >
          Description <span aria-hidden="true" className="text-error">*</span>
        </label>
        <textarea
          id={`${idPrefix}-description`}
          name="description"
          rows={4}
          required
          value={values.description}
          onChange={(e) => onChange("description", e.target.value)}
          onBlur={(e) => onBlur("description", e.target.value)}
          aria-invalid={errors.description ? "true" : "false"}
          aria-describedby={
            errors.description ? `${idPrefix}-description-error` : undefined
          }
          placeholder="Describe the goal, schedule, and how volunteers can help..."
          className={`textarea textarea-bordered w-full ${
            errors.description ? "textarea-error" : ""
          }`}
        />
        {errors.description && (
          <p
            id={`${idPrefix}-description-error`}
            className="mt-1.5 text-sm text-error"
          >
            {errors.description}
          </p>
        )}
      </div>
    </>
  );
}
