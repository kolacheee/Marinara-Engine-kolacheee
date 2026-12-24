import { useState, type CSSProperties, type ReactNode } from "react";

/** A fight token's picture. A picture that fails to load (a deleted gallery image, a moved avatar)
 *  draws `fallback` instead, so the token shows its initials rather than a broken image. */
export function TokenPicture({
  src,
  alt,
  className,
  style,
  fallback,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallback: ReactNode;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (failedSrc === src) return <>{fallback}</>;
  return <img src={src} alt={alt} className={className} style={style} onError={() => setFailedSrc(src)} />;
}
