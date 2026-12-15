import React from "react";
export default function Image({
  src,
  alt = "",
  fill,
  priority,
  unoptimized,
  quality,
  sizes,
  placeholder,
  blurDataURL,
  style,
  onError,
  ...props
}: any) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  const url = typeof src === "string" ? src : src?.src;
  return (
    <img
      {...props}
      src={failed ? "/image-unavailable.svg" : url}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      style={{
        ...(fill
          ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
          : {}),
        ...style,
      }}
      onError={(e) => {
        if (!failed) setFailed(true);
        onError?.(e);
      }}
    />
  );
}
