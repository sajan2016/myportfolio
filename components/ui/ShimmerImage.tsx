"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ShimmerImageProps = ImageProps & {
  shimmerClassName?: string;
};

export function ShimmerImage({
  alt,
  className,
  fill,
  onError,
  onLoad,
  shimmerClassName,
  ...props
}: ShimmerImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const node = imageRef.current;
    if (!node) {
      return;
    }

    const markLoaded = () => {
      if (node.complete || node.naturalWidth > 0) {
        setLoaded(true);
      }
    };

    markLoaded();
    node.addEventListener("load", markLoaded);
    node.addEventListener("error", markLoaded);

    return () => {
      node.removeEventListener("load", markLoaded);
      node.removeEventListener("error", markLoaded);
    };
  }, []);

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "shimmer shimmer-image",
          fill && "shimmer-image--fill",
          loaded && "shimmer-image--loaded",
          shimmerClassName,
        )}
      />
      <Image
        {...props}
        ref={imageRef}
        alt={alt}
        fill={fill}
        className={className}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoaded(true);
          onError?.(event);
        }}
      />
    </>
  );
}
