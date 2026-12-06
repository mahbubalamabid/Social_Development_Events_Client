import { Suspense } from "react";
import LoginForm from "../../components/LoginForm";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-[50vh] max-w-md items-center justify-center px-4">
          <span className="loading loading-spinner loading-lg text-emerald-600" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
