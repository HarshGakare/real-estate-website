"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import ImageUploader, { type UploadedImage } from "@/components/admin/ImageUploader";
import apiClient from "@/lib/axiosClient";
import type { Agent } from "@/types";

const agentFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please provide a valid email"),
  phone: z.string().trim().min(7, "Please provide a valid phone number"),
  whatsapp: z.string().trim().optional(),
  bio: z.string().trim().min(20, "Bio must be at least 20 characters"),
  facebook: z.string().trim().optional(),
  instagram: z.string().trim().optional(),
  linkedin: z.string().trim().optional(),
  twitter: z.string().trim().optional(),
  isActive: z.boolean(),
});

type AgentFormValues = z.infer<typeof agentFormSchema>;

interface AgentFormProps {
  agent?: Agent;
}

export default function AgentForm({ agent }: AgentFormProps) {
  const router = useRouter();
  const isEditing = !!agent;
  const [profileImage, setProfileImage] = useState<UploadedImage[]>(
    agent ? [{ ...agent.profileImage, isFeatured: true }] : []
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AgentFormValues>({
    resolver: zodResolver(agentFormSchema),
    defaultValues: agent
      ? {
          name: agent.name,
          email: agent.email,
          phone: agent.phone,
          whatsapp: agent.whatsapp,
          bio: agent.bio,
          facebook: agent.socialLinks?.facebook,
          instagram: agent.socialLinks?.instagram,
          linkedin: agent.socialLinks?.linkedin,
          twitter: agent.socialLinks?.twitter,
          isActive: agent.isActive,
        }
      : { isActive: true },
  });

  async function onSubmit(values: AgentFormValues) {
    if (profileImage.length === 0) {
      toast.error("Please upload a profile photo");
      return;
    }

    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      whatsapp: values.whatsapp || undefined,
      bio: values.bio,
      profileImage: { url: profileImage[0].url, publicId: profileImage[0].publicId },
      socialLinks: {
        facebook: values.facebook || undefined,
        instagram: values.instagram || undefined,
        linkedin: values.linkedin || undefined,
        twitter: values.twitter || undefined,
      },
      isActive: values.isActive,
    };

    try {
      if (isEditing) {
        await apiClient.put(`/agents/${agent._id}`, payload);
        toast.success("Agent updated");
      } else {
        await apiClient.post("/agents", payload);
        toast.success("Agent created");
      }
      router.push("/admin/agents");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to save agent");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Profile Photo</h2>
        <div className="mt-4">
          <ImageUploader
            images={profileImage}
            onChange={setProfileImage}
            multiple={false}
            label=""
          />
        </div>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Contact Information</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Full Name" {...register("name")} error={errors.name?.message} />
          <Input label="Email" type="email" {...register("email")} error={errors.email?.message} />
          <Input label="Phone" {...register("phone")} error={errors.phone?.message} />
          <Input label="WhatsApp (optional)" {...register("whatsapp")} />
          <div className="sm:col-span-2">
            <Textarea label="Bio" rows={4} {...register("bio")} error={errors.bio?.message} />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <h2 className="font-display text-lg font-medium text-ink-900">Social Links (optional)</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Facebook" placeholder="https://facebook.com/..." {...register("facebook")} />
          <Input label="Instagram" placeholder="https://instagram.com/..." {...register("instagram")} />
          <Input label="LinkedIn" placeholder="https://linkedin.com/..." {...register("linkedin")} />
          <Input label="Twitter / X" placeholder="https://x.com/..." {...register("twitter")} />
        </div>
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-6">
        <label className="flex items-center gap-2 text-sm text-ink-800">
          <input type="checkbox" {...register("isActive")} className="h-4 w-4 rounded" />
          Active (visible on the public site)
        </label>
      </section>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={() => router.push("/admin/agents")}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {isEditing ? "Save Changes" : "Create Agent"}
        </Button>
      </div>
    </form>
  );
}
