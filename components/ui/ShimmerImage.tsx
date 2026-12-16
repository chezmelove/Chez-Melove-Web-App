"use client";

import { useState } from "react";

type ShimmerImageProps = {
  src?: string | null;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
};

/** Responsive image primitive for static assets and future CMS/Supabase URLs. */
export default function ShimmerImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  wrapperClassName = "h-full w-full",
  priority = false,
  sizes = "(max-width: 768px) 90vw, 50vw",
  objectPosition = "center",
}: ShimmerImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const loaded = Boolean(src) && loadedSrc === src;
  const failed = !src || failedSrc === src;

  return (
    <div
      className={`relative isolate overflow-hidden bg-stone-200 ${wrapperClassName}`}
      aria-busy={Boolean(src) && !loaded && !failed}
    >
      {!loaded && !failed && (
        <div className="absolute inset-0 z-[1] overflow-hidden bg-stone-200" aria-hidden="true">
          <div className="image-shimmer absolute inset-0" />
          <div className="absolute inset-x-[22%] bottom-0 top-0 bg-white/10 blur-2xl" />
        </div>
      )}
      {src && !failed ? (
        // Native img accepts future Supabase Storage URLs without hard-coding
        // remote hosts in next.config; parent controls the rendered dimensions.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          sizes={sizes}
          style={{ objectPosition }}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`${className} transition-opacity duration-500 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-200 via-stone-100 to-stone-300"
          role="img"
          aria-label={alt}
        >
          <span className="px-4 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">Chez Melove</span>
        </div>
      )}
    </div>
  );
}
