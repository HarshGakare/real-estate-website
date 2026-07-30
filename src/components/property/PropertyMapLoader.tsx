"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Loading";

const PropertyMap = dynamic(() => import("./PropertyMap"), {
  ssr: false,
  loading: () => <Skeleton className="h-80 w-full rounded-xl" />,
});

export default PropertyMap;
