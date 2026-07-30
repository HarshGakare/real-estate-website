"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X, Upload, Loader2, Star } from "lucide-react";
import toast from "react-hot-toast";
import { clsx } from "clsx";
import apiClient from "@/lib/axiosClient";

export interface UploadedImage {
  url: string;
  publicId: string;
  isFeatured?: boolean;
}

interface ImageUploaderProps {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  multiple?: boolean;
  label?: string;
}

export default function ImageUploader({
  images,
  onChange,
  multiple = true,
  label = "Photos",
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;

    setIsUploading(true);
    const uploaded: UploadedImage[] = [];

    try {
      for (const file of Array.from(fileList)) {
        const formData = new FormData();
        formData.append("file", file);

        const res = await apiClient.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        uploaded.push({ url: res.data.data.url, publicId: res.data.data.publicId });
      }

      const next = multiple ? [...images, ...uploaded] : uploaded;
      onChange(
        next.map((img, i) => ({ ...img, isFeatured: img.isFeatured ?? i === 0 }))
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to upload image");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removeImage(publicId: string) {
    const next = images.filter((img) => img.publicId !== publicId);
    if (next.length > 0 && !next.some((img) => img.isFeatured)) {
      next[0].isFeatured = true;
    }
    onChange(next);
  }

  function setFeatured(publicId: string) {
    onChange(images.map((img) => ({ ...img, isFeatured: img.publicId === publicId })));
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-800">{label}</label>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {images.map((img) => (
          <div
            key={img.publicId}
            className={clsx(
              "group relative aspect-square overflow-hidden rounded-lg border-2",
              img.isFeatured ? "border-brass-500" : "border-ink-100"
            )}
          >
            <Image src={img.url} alt="" fill sizes="150px" className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-ink-900/0 opacity-0 transition group-hover:bg-ink-900/40 group-hover:opacity-100">
              {!img.isFeatured && (
                <button
                  type="button"
                  onClick={() => setFeatured(img.publicId)}
                  title="Set as featured image"
                  className="rounded-full bg-white p-1.5 text-ink-800 hover:bg-brass-400"
                >
                  <Star className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => removeImage(img.publicId)}
                title="Remove image"
                className="rounded-full bg-white p-1.5 text-ink-800 hover:bg-red-500 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            {img.isFeatured && (
              <span className="absolute left-1.5 top-1.5 rounded bg-brass-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                Featured
              </span>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
          className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-ink-100 text-ink-400 hover:border-ink-400 hover:text-ink-600 disabled:opacity-50"
        >
          {isUploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <Upload className="h-5 w-5" />
              <span className="text-xs">Upload</span>
            </>
          )}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple={multiple}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}
