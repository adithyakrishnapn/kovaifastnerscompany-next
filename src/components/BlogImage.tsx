"use client";

import { useState, useEffect } from "react";

interface BlogImageProps {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function BlogImage({ src, alt, className, style }: BlogImageProps) {
  const defaultImage = "/img/carousel-1.jpg";
  const [imgSrc, setImgSrc] = useState(src || defaultImage);

  // Sync state if src changes
  useEffect(() => {
    setImgSrc(src || defaultImage);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      onError={() => {
        if (imgSrc !== defaultImage) {
          setImgSrc(defaultImage);
        }
      }}
    />
  );
}
