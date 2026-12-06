import Link from "next/link";
import {
  CalendarPlus,
  Users,
  ClipboardCheck,
  MapPin,
  Sparkles,
} from "lucide-react";
import RecentEventsSection from "../components/RecentEventsSection";
import NewsletterSection from "../components/NewsletterSection";

export const metadata = {
  title: "Home",
};

const FEATURES = [
  {
    title: "Create Local Events",
    description:
      "Organize neighborhood cleanups, tree plantations, and donation drives with clear dates and locations.",
    icon: CalendarPlus,
  },
  {
    title: "Join With One Click",
    description:
      "Browse upcoming community service events and commit your participation in seconds.",
    icon: Users,
  },
  {
    title: "Track & Manage Easily",
    description:
      "Review all events you have joined or update and manage the initiatives you created.",
    icon: ClipboardCheck,
  },
];

const GALLERY_ITEMS = [
  {
    src: "/gallery/winter-clothes.jpg",
    alt: "Volunteers distributing winter clothes and blankets to neighbors at a community booth",
    caption: "Winter Clothes Distribution — Mirpur 10, Dhaka",
  },
  {
    src: "/gallery/tree-plantation.jpg",
    alt: "Community volunteers planting young green saplings along an urban park",
    caption: "Neighborhood Tree Plantation Drive",
  },
  {
    src: "/gallery/road-cleanup.jpg",
    alt: "Local volunteers wearing gloves collecting litter and recyclables in a park",
    caption: "Weekend Park & Road Cleanup Campaign",
  },
  {
    src: "/gallery/food-donation.jpg",
    alt: "Volunteers arranging and handing out food packages at a community table",
    caption: "Community Food & Relief Distribution",
  },
];

export default function Home() {
  return (
    <div>
      <section
        aria-labelledby="banner-heading"
        className="border-b border-base-300 bg-gradient-to-br from-emerald-50 via-base-100 to-teal-50 dark:border-slate-800 dark:from-[#06231d] dark:via-[#090e17] dark:to-[#0a192f]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/70 dark:text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Community-Driven Social Impact
            </span>
            <h1
              id="banner-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-base-content sm:text-4xl lg:text-5xl"
            >
              Build Stronger Communities Together
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-base-content/80 sm:text-lg">
              Create, join, and track social service events in your local area—from
              winter clothes distribution in Mirpur 10 to neighborhood cleanups
              and tree plantation drives.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/upcoming-events"
                className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Explore Upcoming Events
              </Link>
              <Link
                href="/create-event"
                className="btn btn-outline border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white dark:border-emerald-400 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
              >
                Create an Event
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-emerald-200 bg-base-100 p-5 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]">
              <span className="w-fit rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
                Donation
              </span>
              <h2 className="mt-3 text-lg font-bold text-base-content">
                Winter Clothes Distribution
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-base-content/75">
                <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Mirpur 10, Dhaka</span>
              </p>
            </article>

            <article className="flex h-full flex-col justify-between rounded-2xl border border-emerald-200 bg-base-100 p-5 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]">
              <span className="w-fit rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
                Relief
              </span>
              <h2 className="mt-3 text-lg font-bold text-base-content">
                Blanket Distribution for the Needy
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-base-content/75">
                <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Mohammadpur, Dhaka</span>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="features-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 text-center">
          <h2
            id="features-heading"
            className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl"
          >
            How SocialServe Helps Your Community
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-base-content/75">
            Simple tools designed to turn local goodwill into organized action.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-base-content">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-base-content/75">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <RecentEventsSection />

      <section
        aria-labelledby="gallery-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 text-center">
          <h2
            id="gallery-heading"
            className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl"
          >
            Community Action Gallery
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-base leading-relaxed text-base-content/75">
            Moments from volunteer-led social development initiatives across
            local neighborhoods.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item) => (
            <article
              key={item.src}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="aspect-video w-full object-cover"
              />
              <div className="p-4">
                <p className="text-sm font-medium text-base-content">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
