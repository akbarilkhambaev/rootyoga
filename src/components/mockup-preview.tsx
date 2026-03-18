import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MockupPreviewProps = {
  src: string;
  alt: string;
  videoSrc?: string;
  poster?: string;
  className?: string;
  frameClassName?: string;
  imageClassName?: string;
  overlayClassName?: string;
  sizes?: string;
  priority?: boolean;
  contain?: boolean;
  children?: ReactNode;
};

export function MockupPreview({
  src,
  alt,
  videoSrc,
  poster,
  className,
  frameClassName,
  imageClassName,
  overlayClassName,
  sizes = "100vw",
  priority = false,
  contain = true,
  children,
}: MockupPreviewProps) {
  return (
    <div className={cn("relative overflow-hidden bg-[#e1d7ce]", className)}>
      <div
        className={cn(
          "absolute inset-[8%_10%] overflow-hidden border border-white/35 bg-[#f4eee8] shadow-[0_24px_80px_rgba(62,31,28,0.12)]",
          frameClassName,
        )}
      >
        {videoSrc ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={poster ?? src}
            aria-label={alt}
            className={cn(
              "absolute inset-0 h-full w-full",
              contain ? "object-contain object-top" : "object-cover object-center",
              imageClassName,
            )}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              contain ? "object-contain object-top" : "object-cover object-center",
              imageClassName,
            )}
          />
        )}
        <div
          className={cn(
            "absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(62,31,28,0.18))]",
            overlayClassName,
          )}
        />
      </div>
      {children}
    </div>
  );
}