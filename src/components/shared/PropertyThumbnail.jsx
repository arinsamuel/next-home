"use client";

import { useState } from "react";
import Image from "next/image";
import { HiOutlineHomeModern } from "react-icons/hi2";

export default function PropertyThumbnail({ src, alt, className = "", sizes = "100vw" }) {
  const hasSource = typeof src === "string" && src.trim().length > 0;
  const [failedSource, setFailedSource] = useState(null);
  const showFallback = !hasSource || failedSource === src;

  return (
    <div
      role={showFallback ? "img" : undefined}
      aria-label={showFallback ? `${alt || "Property"} image unavailable` : undefined}
      className={`relative flex items-center justify-center overflow-hidden bg-slate-100 ${className}`}
    >
      {showFallback ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400">
          <HiOutlineHomeModern className="h-6 w-6" aria-hidden="true" />
          <span className="text-[9px] font-semibold uppercase tracking-wide">No image</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt || "Property"}
          fill
          sizes={sizes}
          className="object-cover"
          onError={() => setFailedSource(src)}
        />
      )}
    </div>
  );
}
