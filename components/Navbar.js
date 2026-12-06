"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  HandHeart,
  Menu,
  X,
  LogIn,
  LogOut,
  CalendarPlus,
  ClipboardList,
  CheckSquare,
} from "lucide-react";
import { signOut, useSession } from "../lib/auth-client";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState(null);
  const profileRef = useRef(null);

  const showAvatarImage = Boolean(user?.image) && failedImageSrc !== user.image;

  useEffect(() => {
    function handleOutsideClick(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);

    const { error } = await signOut();
    if (error) {
      toast.error(error.message || "Could not log out. Please try again.");
      return;
    }

    toast.success("Logged out successfully");
    router.push("/");
    router.refresh();
  };

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur dark:border-slate-800 dark:bg-[#090e17]/95">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-base-content"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <HandHeart className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>SocialServe</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3">
          <ul className="hidden items-center gap-4 md:flex">
            <li>
              <Link
                href="/upcoming-events"
                aria-current={pathname === "/upcoming-events" ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === "/upcoming-events"
                    ? "bg-emerald-50 font-semibold text-emerald-700 underline decoration-2 underline-offset-4 dark:bg-emerald-900/50 dark:text-emerald-300"
                    : "text-base-content/80 hover:bg-base-200 hover:text-base-content"
                }`}
              >
                Upcoming Events
              </Link>
            </li>

            <li>
              <ThemeToggle />
            </li>

            {isPending ? (
              <li>
                <div
                  className="h-8 w-20 animate-pulse rounded-lg bg-base-300"
                  aria-label="Checking login status"
                />
              </li>
            ) : !user ? (
              <li>
                <Link
                  href="/login"
                  aria-current={pathname === "/login" ? "page" : undefined}
                  className="btn btn-sm border-0 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Login</span>
                </Link>
              </li>
            ) : (
              <>
                <li className="relative" ref={profileRef}>
                  <div className="group relative flex items-center">
                    <button
                      type="button"
                      onClick={() => setProfileMenuOpen((prev) => !prev)}
                      aria-expanded={profileMenuOpen}
                      aria-controls="profile-dropdown-menu"
                      aria-label={`Open account menu for ${user.name}`}
                      className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-emerald-600 bg-emerald-100 text-sm font-bold text-emerald-800 dark:border-emerald-400 dark:bg-emerald-900 dark:text-emerald-200"
                    >
                      {showAvatarImage ? (
                        <img
                          src={user.image}
                          alt={user.name}
                          onError={() => setFailedImageSrc(user.image)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>{userInitial}</span>
                      )}
                    </button>

                    <span
                      role="tooltip"
                      className="pointer-events-none absolute top-full left-1/2 z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-base-content px-2.5 py-1 text-xs font-medium text-base-100 opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                    >
                      {user.name}
                    </span>
                  </div>

                  {profileMenuOpen && (
                    <ul
                      id="profile-dropdown-menu"
                      className="absolute right-0 z-50 mt-2 w-52 rounded-xl border border-base-300 bg-base-100 p-2 shadow-lg dark:border-slate-700 dark:bg-[#111827]"
                    >
                      <li>
                        <Link
                          href="/create-event"
                          onClick={() => setProfileMenuOpen(false)}
                          aria-current={pathname === "/create-event" ? "page" : undefined}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-base-200"
                        >
                          <CalendarPlus className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Create Event</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/manage-events"
                          onClick={() => setProfileMenuOpen(false)}
                          aria-current={pathname === "/manage-events" ? "page" : undefined}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-base-200"
                        >
                          <ClipboardList className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Manage Events</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/joined-events"
                          onClick={() => setProfileMenuOpen(false)}
                          aria-current={pathname === "/joined-events" ? "page" : undefined}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-base-200"
                        >
                          <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          <span>Joined Events</span>
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>

                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-sm btn-outline border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white dark:border-emerald-400 dark:text-emerald-300 dark:hover:bg-emerald-600 dark:hover:text-white"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </li>
              </>
            )}
          </ul>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="btn btn-ghost btn-sm"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-base-300 bg-base-100 px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#090e17]"
        >
          <ul className="flex flex-col gap-2">
            <li>
              <Link
                href="/upcoming-events"
                onClick={() => setMobileMenuOpen(false)}
                aria-current={pathname === "/upcoming-events" ? "page" : undefined}
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                  pathname === "/upcoming-events"
                    ? "bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                    : "hover:bg-base-200"
                }`}
              >
                Upcoming Events
              </Link>
            </li>

            {isPending ? (
              <li>
                <div className="h-9 w-full animate-pulse rounded-lg bg-base-300" />
              </li>
            ) : !user ? (
              <li>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn btn-sm mt-1 w-full border-0 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>Login</span>
                </Link>
              </li>
            ) : (
              <>
                <li className="flex items-center gap-3 rounded-lg bg-base-200/70 px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-emerald-600 bg-emerald-100 text-xs font-bold text-emerald-800 dark:border-emerald-400 dark:bg-emerald-900 dark:text-emerald-200">
                    {showAvatarImage ? (
                      <img
                        src={user.image}
                        alt={user.name}
                        onError={() => setFailedImageSrc(user.image)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>{userInitial}</span>
                    )}
                  </div>
                  <span className="text-sm font-medium">{user.name}</span>
                </li>
                <li>
                  <Link
                    href="/create-event"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-base-200"
                  >
                    Create Event
                  </Link>
                </li>
                <li>
                  <Link
                    href="/manage-events"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-base-200"
                  >
                    Manage Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/joined-events"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-base-200"
                  >
                    Joined Events
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-sm btn-outline mt-1 w-full border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-300"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Logout</span>
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
