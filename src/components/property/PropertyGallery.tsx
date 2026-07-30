"use client";

import { useState } from "react";
import Image from "next/image";
import { clsx } from "clsx";
import type { PropertyImage } from "@/types";

export default function PropertyGallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const sorted = [...images].sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  const [activeIndex, setActiveIndex] = useState(0);

  if (sorted.length === 0) {
    return (
      <div className="flex h-96 items-center justify-center rounded-xl bg-ink-50 text-ink-400">
        No images available
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-72 w-full overflow-hidden rounded-xl bg-ink-50 sm:h-[420px]">
        <Image
          src={sorted[activeIndex].url}
          alt={`${title} — photo ${activeIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
        />
      </div>

      {sorted.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {sorted.map((img, i) => (
            <button
              key={img.publicId}
              onClick={() => setActiveIndex(i)}
              aria-label={`View photo ${i + 1}`}
              className={clsx(
                "relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2",
                i === activeIndex ? "border-ink-800" : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
