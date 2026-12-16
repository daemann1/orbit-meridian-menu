import { useState } from "react";

// Loads /images/<path>. If the file is missing, an empty neutral tile keeps the layout intact.
export default function Img({ src, alt = "", className = "", style }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <span className={`img-missing ${className}`} style={style} aria-hidden="true" />;
  return (
    <img
      src={`/images/${src}`}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
