"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { signUp, useSession } from "../lib/auth-client";
import {
  validateEmail,
  validatePhotoURL,
  validateRegisterName,
  validateRegisterPassword,
} from "../lib/authValidation";

export default function RegisterForm() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    photoURL: false,
    password: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const photoRef = useRef(null);
  const passwordRef = useRef(null);

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace("/");
    }
  }, [isPending, session, router]);

  const validateField = (field, value) => {
    if (field === "name") return validateRegisterName(value);
    if (field === "email") return validateEmail(value);
    if (field === "photoURL") return validatePhotoURL(value);
    if (field === "password") return validateRegisterPassword(value);
    return "";
  };

  const handleBlur = (field, value) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleChange = (field, value) => {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "photoURL") setPhotoURL(value);
    if (field === "password") setPassword(value);

    if (touched[field] && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateRegisterName(name),
      email: validateEmail(email),
      photoURL: validatePhotoURL(photoURL),
      password: validateRegisterPassword(password),
    };

    setTouched({
      name: true,
      email: true,
      photoURL: true,
      password: true,
    });
    setErrors(nextErrors);

    if (nextErrors.name) {
      toast.error(nextErrors.name);
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      toast.error(nextErrors.email);
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.photoURL) {
      toast.error(nextErrors.photoURL);
      photoRef.current?.focus();
      return;
    }
    if (nextErrors.password) {
      toast.error(nextErrors.password);
      passwordRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    const { error } = await signUp.email({
      name: name.trim(),
      email: email.trim(),
      image: photoURL.trim(),
      password,
    });
    setIsSubmitting(false);

    if (error) {
      toast.error(error.message || "Could not create account.");
      return;
    }

    toast.success("Registration successful! Welcome to SocialServe.");
    router.push("/");
    router.refresh();
  };

  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8 dark:border-slate-700/80 dark:bg-[#111827]">
        <h1
          id="register-heading"
          className="text-2xl font-bold tracking-tight text-base-content"
        >
          Create an Account
        </h1>
        <p className="mt-2 text-sm text-base-content/75">
          Join SocialServe to create, join, and manage community events.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="register-heading"
          className="mt-6 space-y-5"
        >
          <div>
            <label
              htmlFor="register-name"
              className="mb-1.5 block text-sm font-medium text-base-content"
            >
              Name <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              ref={nameRef}
              id="register-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={(e) => handleBlur("name", e.target.value)}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              placeholder="Your full name"
              className={`input input-bordered w-full ${
                errors.name ? "input-error" : ""
              }`}
            />
            {errors.name && (
              <p id="register-name-error" className="mt-1.5 text-sm text-error">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1.5 block text-sm font-medium text-base-content"
            >
              Email <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              ref={emailRef}
              id="register-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="next"
              value={email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={(e) => handleBlur("email", e.target.value)}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "register-email-error" : undefined}
              placeholder="you@example.com"
              className={`input input-bordered w-full ${
                errors.email ? "input-error" : ""
              }`}
            />
            {errors.email && (
              <p id="register-email-error" className="mt-1.5 text-sm text-error">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-photo"
              className="mb-1.5 block text-sm font-medium text-base-content"
            >
              Photo URL <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              ref={photoRef}
              id="register-photo"
              name="photoURL"
              type="url"
              required
              autoComplete="photo"
              spellCheck={false}
              enterKeyHint="next"
              value={photoURL}
              onChange={(e) => handleChange("photoURL", e.target.value)}
              onBlur={(e) => handleBlur("photoURL", e.target.value)}
              aria-invalid={errors.photoURL ? "true" : "false"}
              aria-describedby={
                errors.photoURL ? "register-photo-error" : undefined
              }
              placeholder="https://example.com/avatar.jpg"
              className={`input input-bordered w-full ${
                errors.photoURL ? "input-error" : ""
              }`}
            />
            {errors.photoURL && (
              <p id="register-photo-error" className="mt-1.5 text-sm text-error">
                {errors.photoURL}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1 block text-sm font-medium text-base-content"
            >
              Password <span aria-hidden="true" className="text-error">*</span>
            </label>
            <p
              id="register-password-rules"
              className="mb-1.5 text-xs text-base-content/70"
            >
              Must be at least 6 characters with an uppercase and a lowercase
              letter.
            </p>
            <div className="relative">
              <input
                ref={passwordRef}
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                enterKeyHint="done"
                value={password}
                onChange={(e) => handleChange("password", e.target.value)}
                onBlur={(e) => handleBlur("password", e.target.value)}
                aria-invalid={errors.password ? "true" : "false"}
                aria-describedby={
                  errors.password
                    ? "register-password-rules register-password-error"
                    : "register-password-rules"
                }
                placeholder="Create a strong password"
                className={`input input-bordered w-full pr-11 ${
                  errors.password ? "input-error" : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-2 flex items-center px-2 text-base-content/70 hover:text-base-content"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.password && (
              <p
                id="register-password-error"
                className="mt-1.5 text-sm text-error"
              >
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn w-full border-0 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            {isSubmitting ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <UserPlus className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isSubmitting ? "Creating account..." : "Register"}</span>
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-base-content/80">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
