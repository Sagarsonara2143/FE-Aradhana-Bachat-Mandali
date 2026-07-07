"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Loader2, LogIn, TriangleAlert } from "lucide-react";
import { login } from "@/services/auth.service";
import { useI18n } from "@/lib/i18n";

type FormValues = { identifier: string; password: string; remember?: boolean };

const fieldClass =
  "mt-1 w-full rounded-xl border border-primary-100 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200";

export function LoginForm() {
  const { t } = useI18n();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const schema = useMemo(
    () =>
      z.object({
        identifier: z.string().min(3, t("val.identifier")),
        password: z.string().min(1, t("val.password")),
        remember: z.boolean().optional(),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "", password: "", remember: false },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setMessage("");
    const result = await login({
      identifier: values.identifier,
      password: values.password,
      remember: values.remember,
    });
    setSubmitting(false);
    if (!result.success) setMessage(result.message);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card" noValidate>
      <h1 className="text-2xl">{t("login.title")}</h1>
      <p className="mt-1 text-sm text-slate-600">{t("login.subtitle")}</p>

      {message && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="identifier" className="text-primary-900 text-sm font-medium">
            {t("login.identifier")}
          </label>
          <input id="identifier" type="text" className={fieldClass} {...register("identifier")} />
          {errors.identifier && (
            <p className="text-error mt-1 text-xs">{errors.identifier.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="text-primary-900 text-sm font-medium">
            {t("login.password")}
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`${fieldClass} pr-11`}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {errors.password && <p className="text-error mt-1 text-xs">{errors.password.message}</p>}
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              className="border-primary-200 text-primary-800 focus:ring-primary-200 h-4 w-4 rounded"
              {...register("remember")}
            />
            {t("login.remember")}
          </label>
          <Link
            href="/contact"
            className="text-primary-800 hover:text-accent-600 text-sm font-medium"
          >
            {t("login.forgot")}
          </Link>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t("login.signingIn")}
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {t("login.signIn")}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
