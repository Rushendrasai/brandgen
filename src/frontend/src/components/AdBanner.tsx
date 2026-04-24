interface AdBannerProps {
  imageUrl: string;
  linkUrl: string;
  alt?: string;
  width?: number;
  height?: number;
}

export default function AdBanner({
  imageUrl,
  linkUrl,
  alt = "Advertisement",
  width = 960,
  height = 200,
}: AdBannerProps) {
  return (
    <div className="w-full py-4">
      <div className="max-w-5xl mx-auto px-4">
        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-xl border border-border shadow-card hover:shadow-card-hover transition-smooth"
          data-ocid="ad.banner.link"
        >
          <img
            src={imageUrl}
            alt={alt}
            width={width}
            height={height}
            style={{
              width: "100%",
              maxWidth: `${width}px`,
              height: "auto",
              display: "block",
            }}
            loading="lazy"
          />
        </a>
      </div>
    </div>
  );
}
