"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { X } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import apiClient from "@/lib/axiosClient";

const POPUP_DELAY_MS = 3 * 1000; // 3 seconds (TEMP — revert for production)
const DISMISS_STORAGE_KEY_PREFIX = "lead-popup-dismissed:";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please provide a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{7,14}$/, "Use international format, e.g. +14155552671"),
});

const otpSchema = z.object({
  code: z.string().trim().length(6, "Enter the 6-digit code"),
});

type ContactValues = z.infer<typeof contactSchema>;
type OtpValues = z.infer<typeof otpSchema>;

type Step = "hidden" | "form" | "otp" | "done";

export default function LeadCapturePopup({ propertyId }: { propertyId: string }) {
  const [step, setStep] = useState<Step>("hidden");
  const [contact, setContact] = useState<ContactValues | null>(null);

  useEffect(() => {
    const dismissKey = `${DISMISS_STORAGE_KEY_PREFIX}${propertyId}`;
    if (sessionStorage.getItem(dismissKey)) return;

    const timer = setTimeout(() => setStep("form"), POPUP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [propertyId]);

  function dismiss() {
    sessionStorage.setItem(`${DISMISS_STORAGE_KEY_PREFIX}${propertyId}`, "1");
    setStep("hidden");
  }

  const contactForm = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });
  const otpForm = useForm<OtpValues>({ resolver: zodResolver(otpSchema) });

  async function onSubmitContact(values: ContactValues) {
    try {
      await apiClient.post("/leads", { ...values, property: propertyId });
      setContact(values);
      setStep("otp");
      toast.success("Verification code sent to your phone");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send code");
    }
  }

  async function onSubmitOtp(values: OtpValues) {
    if (!contact) return;
    try {
      await apiClient.post("/leads/verify-otp", {
        ...contact,
        property: propertyId,
        code: values.code,
      });
      setStep("done");
      toast.success("Thanks! An agent will reach out soon.");
      sessionStorage.setItem(`${DISMISS_STORAGE_KEY_PREFIX}${propertyId}`, "1");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Invalid code");
    }
  }

  if (step === "hidden") return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div className="absolute inset-0 bg-ink-900/50" onClick={dismiss} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-sm rounded-xl bg-white p-6 shadow-xl animate-fadeIn">
        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-4 top-4 text-ink-400 hover:text-ink-800"
        >
          <X className="h-5 w-5" />
        </button>

        {step === "form" && (
          <>
            <h3 className="font-display text-lg font-medium text-ink-900">
              Still exploring this property?
            </h3>
            <p className="mt-1 text-sm text-ink-400">
              Leave your details and we&apos;ll have an agent follow up with everything you need.
            </p>
            <form
              onSubmit={contactForm.handleSubmit(onSubmitContact)}
              className="mt-4 space-y-3"
            >
              <Input
                placeholder="Full name"
                {...contactForm.register("name")}
                error={contactForm.formState.errors.name?.message}
              />
              <Input
                placeholder="Email"
                type="email"
                {...contactForm.register("email")}
                error={contactForm.formState.errors.email?.message}
              />
              <Input
                placeholder="Phone (e.g. +14155552671)"
                {...contactForm.register("phone")}
                error={contactForm.formState.errors.phone?.message}
              />
              <Button
                type="submit"
                isLoading={contactForm.formState.isSubmitting}
                className="w-full"
              >
                Send Verification Code
              </Button>
            </form>
          </>
        )}

        {step === "otp" && (
          <>
            <h3 className="font-display text-lg font-medium text-ink-900">Verify your phone</h3>
            <p className="mt-1 text-sm text-ink-400">
              We texted a 6-digit code to {contact?.phone}. Enter it below.
            </p>
            <form onSubmit={otpForm.handleSubmit(onSubmitOtp)} className="mt-4 space-y-3">
              <Input
                placeholder="6-digit code"
                inputMode="numeric"
                maxLength={6}
                {...otpForm.register("code")}
                error={otpForm.formState.errors.code?.message}
              />
              <Button type="submit" isLoading={otpForm.formState.isSubmitting} className="w-full">
                Verify &amp; Submit
              </Button>
            </form>
          </>
        )}

        {step === "done" && (
          <div className="py-4 text-center">
            <h3 className="font-display text-lg font-medium text-ink-900">You&apos;re all set!</h3>
            <p className="mt-1 text-sm text-ink-400">
              An agent will reach out shortly. Check your email for confirmation.
            </p>
            <Button onClick={dismiss} className="mt-4 w-full">
              Close
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
