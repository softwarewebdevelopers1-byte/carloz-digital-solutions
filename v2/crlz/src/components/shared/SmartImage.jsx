import { useState } from "react";

const FALLBACK =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60";

export default function SmartImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  ...rest
}) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed || !src ? FALLBACK : src}
      alt={alt || ""}
      className={className}
      loading={loading}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
