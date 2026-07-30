"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import apiClient from "@/lib/axiosClient";

const inquiryFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please provide a valid email"),
  phone: z.string().trim().min(7, "Please provide a valid phone number"),
  message: z.string().trim().min(5, "Message must be at least 5 characters"),
});

type InquiryFormValues = z.infer<typeof inquiryFormSchema>;

export default function ContactAgentForm({ propertyId }: { propertyId: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: { message: "I'm interested in this property. Please contact me with more details." },
  });

  async function onSubmit(values: InquiryFormValues) {
    try {
      await apiClient.post("/inquiries", { ...values, property: propertyId });
      toast.success("Your inquiry has been sent to the agent!");
      reset({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send inquiry");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-ink-100 p-5">
      <h3 className="font-display text-lg font-medium text-ink-900">Contact Agent</h3>
      <Input placeholder="Your name" {...register("name")} error={errors.name?.message} />
      <Input placeholder="Your email" type="email" {...register("email")} error={errors.email?.message} />
      <Input placeholder="Your phone number" {...register("phone")} error={errors.phone?.message} />
      <Textarea rows={4} placeholder="Your message" {...register("message")} error={errors.message?.message} />
      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Send Inquiry
      </Button>
    </form>
  );
}
