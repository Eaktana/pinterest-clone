import { Image } from "@imagekit/react";

function Images({ src, alt, className, w, h }) {
  return (
    <Image
      urlEndpoint={import.meta.env.VITE_URL_IK_ENDPOINT}
      src={src}
      transformation={[{ width: w, height: h }]}
      alt={alt}
      loading="lazy"
      className={className}
      lqip={{ active: true, quality: 20 }}
      responsive={false} 
    />
  );
}

export default Images;
