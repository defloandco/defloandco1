"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ParallaxImageProps = {
  src: string;
  alt: string;
  /** Parallax speed factor. 0 = no parallax, 0.5 = half speed. Default: 0.3 */
  speed?: number;
  className?: string;
};

export function ParallaxImage({ src, alt, speed = 0.3, className }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    function onScroll() {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      // Only compute when element is in view
      if (rect.bottom < 0 || rect.top > windowH) return;
      // Center-based offset: 0 when element center is at viewport center
      const center = rect.top + rect.height / 2;
      const delta = (center - windowH / 2) * speed;
      setOffset(delta);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className={className}
        style={{
          transform: `translateY(${offset}px) scale(1.3)`,
          willChange: "transform",
        }}
      />
    </div>
  );
}
