"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { submitEnquiry } from "@/services/contact.service";
import { useI18n } from "@/lib/i18n";

type FormValues = {
  fullName: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "mt-1 w-full rounded-xl border border-primary-100 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200";

export function ContactForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const schema = useMemo(
    () =>
      z.object({
        fullName: z.string().min(2, t("val.name")),
        mobile: z
          .string()
          .min(7, t("val.mobile"))
          .regex(/^[0-9+\-\s()]+$/, t("val.mobileChars")),
        email: z.union([z.literal(""), z.email(t("val.email"))]),
        subject: z.string().min(2, t("val.subject")),
        message: z.string().min(10, t("val.message")),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: "", mobile: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("submitting");
    setErrorMessage("");
    const result = await submitEnquiry({
      fullName: values.fullName,
      mobile: values.mobile,
      email: values.email || undefined,
      subject: values.subject,
      message: values.message,
    });
    if (result.success) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setErrorMessage(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card" noValidate>
      <h3 className="text-xl">{t("contact.formTitle")}</h3>
      <p className="mt-1 text-sm text-slate-600">{t("contact.formLead")}</p>

      {status === "success" && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2 rounded-xl bg-green-50 p-3 text-sm text-green-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t("contact.success")}</span>
        </div>
      )}
      {status === "error" && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage || t("contact.error")}</span>
        </div>
      )}

      <div className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="text-primary-900 text-sm font-medium">
              {t("contact.fullName")} <span className="text-error">*</span>
            </label>
            <input id="fullName" type="text" className={fieldClass} {...register("fullName")} />
            {errors.fullName && (
              <p className="text-error mt-1 text-xs">{errors.fullName.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="mobile" className="text-primary-900 text-sm font-medium">
              {t("contact.mobile")} <span className="text-error">*</span>
            </label>
            <input
              id="mobile"
              type="tel"
              inputMode="tel"
              className={fieldClass}
              {...register("mobile")}
            />
            {errors.mobile && <p className="text-error mt-1 text-xs">{errors.mobile.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="text-primary-900 text-sm font-medium">
            {t("contact.emailOptional")}{" "}
            <span className="text-slate-400">{t("contact.optional")}</span>
          </label>
          <input id="email" type="email" className={fieldClass} {...register("email")} />
          {errors.email && <p className="text-error mt-1 text-xs">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="subject" className="text-primary-900 text-sm font-medium">
            {t("contact.subject")} <span className="text-error">*</span>
          </label>
          <input id="subject" type="text" className={fieldClass} {...register("subject")} />
          {errors.subject && <p className="text-error mt-1 text-xs">{errors.subject.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="text-primary-900 text-sm font-medium">
            {t("contact.message")} <span className="text-error">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            className={`${fieldClass} resize-y`}
            {...register("message")}
          />
          {errors.message && <p className="text-error mt-1 text-xs">{errors.message.message}</p>}
        </div>

        <button type="submit" className="btn-primary w-full" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t("contact.sending")}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {t("contact.send")}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
