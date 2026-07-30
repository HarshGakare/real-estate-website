"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Home } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import apiClient from "@/lib/axiosClient";

const credentialsSchema = z.object({
  email: z.string().trim().email("Please provide a valid email"),
  password: z.string().min(1, "Password is required"),
});

const otpSchema = z.object({
  code: z.string().trim().length(6, "Enter the 6-digit code"),
});

type CredentialsValues = z.infer<typeof credentialsSchema>;
type OtpValues = z.infer<typeof otpSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");

  const credentialsForm = useForm<CredentialsValues>({ resolver: zodResolver(credentialsSchema) });
  const otpForm = useForm<OtpValues>({ resolver: zodResolver(otpSchema) });

  async function onSubmitCredentials(values: CredentialsValues) {
    try {
      await apiClient.post("/auth/login", values);
      setEmail(values.email);
      setStep("otp");
      toast.success("Verification code sent to your email");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    }
  }

  async function onSubmitOtp(values: OtpValues) {
    try {
      await apiClient.post("/auth/verify-otp", { email, code: values.code });
      toast.success("Welcome back!");
      router.push(searchParams.get("redirect") || "/admin/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Invalid code");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-ink-100 bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-ink-800 text-brass-400">
            <Home className="h-5 w-5" />
          </span>
          <h1 className="mt-3 font-display text-xl font-medium text-ink-900">Admin Sign In</h1>
          <p className="text-sm text-ink-400">Haven &amp; Co. management console</p>
        </div>

        {step === "credentials" ? (
          <form onSubmit={credentialsForm.handleSubmit(onSubmitCredentials)} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="admin@example.com"
              {...credentialsForm.register("email")}
              error={credentialsForm.formState.errors.email?.message}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              {...credentialsForm.register("password")}
              error={credentialsForm.formState.errors.password?.message}
            />
            <Button type="submit" isLoading={credentialsForm.formState.isSubmitting} className="w-full">
              Continue
            </Button>
          </form>
        ) : (
          <form onSubmit={otpForm.handleSubmit(onSubmitOtp)} className="space-y-4">
            <p className="text-sm text-ink-600">
              We sent a 6-digit verification code to <strong>{email}</strong>.
            </p>
            <Input
              label="Verification Code"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              {...otpForm.register("code")}
              error={otpForm.formState.errors.code?.message}
            />
            <Button type="submit" isLoading={otpForm.formState.isSubmitting} className="w-full">
              Verify &amp; Sign In
            </Button>
            <button
              type="button"
              onClick={() => setStep("credentials")}
              className="w-full text-center text-sm text-ink-400 hover:text-ink-800"
            >
              Use a different account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
