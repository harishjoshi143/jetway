import { useState } from "react";
import ContactLinks from "./ContactLinks";
import { Links } from "./Helper";

type ImagesGridProps = {
  images: MediaItem[];
};

const ImagesGrid = ({ images }: ImagesGridProps) => {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 auto-rows-auto gap-4 lg:mt-[5rem]`}
    >
      {images &&
        images.length > 0 &&
        images.map((media, idx) => {
          const [hasError, setHasError] = useState(false);

          return (
            <div
              key={idx}
              className={`overflow-hidden bg-black ${media?.isPortrait ? "col-span-1" : "col-span-2"}`}
            >
              {hasError ? (
                <div className="w-full h-full bg-black"></div>
              ) : media?.type === "image" ? (
                <img
                  src={`${media?.media?.url}`}
                  alt={`project-media-${idx}`}
                  className="w-full h-full object-cover"
                  onError={() => setHasError(true)}
                />
              ) : (
                <video
                  src={media?.media?.url}
                  autoPlay
                  muted
                  playsInline
                  controls={false}
                  className="w-full h-full object-cover"
                  onError={() => setHasError(true)}
                />
              )}
            </div>
          );
        })}
    </div>
  );
};

export default ImagesGrid;
