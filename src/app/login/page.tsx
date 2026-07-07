import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";
import { T } from "@/components/common/T";

export const metadata: Metadata = {
  title: "Member Login",
  description: "Sign in to your Aradhana Bachat member account.",
};

export default function LoginPage() {
  return (
    <main className="bg-primary-900 relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(222,165,46,0.16), transparent 42%), radial-gradient(circle at 80% 30%, rgba(79,122,168,0.25), transparent 45%)",
        }}
      />
      <div className="relative w-full max-w-md">
        <div className="mb-6 text-center">
          <span className="bg-accent-500 text-primary-900 mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="text-primary-100 mt-3 text-sm">
            <T k="login.welcome" />
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
