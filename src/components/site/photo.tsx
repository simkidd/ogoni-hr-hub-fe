import Image from "next/image";

/**
 * Shows a labelled block until there is a real photo to pass as `src`.
 * To keep pages fast, set for each photo:
 * - `sizes`: how wide it appears, so the browser downloads no more than it needs. "300px", or
 *   "(min-width: 1024px) 300px, 100vw" for 300px on large screens and full width on smaller ones.
 * - `quality`: 60 is a smaller file, 90 is sharper.
 * - `preload`: only for the main photo at the top of a page. The rest load as people scroll to them.
 */
export function Photo({
  label,
  src,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  quality = 75,
  preload = false,
}: {
  label: string;
  src?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  quality?: 60 | 75 | 90;
  preload?: boolean;
}) {
  return (
    <div
      className={`relative flex items-end overflow-hidden bg-mist ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          className={`object-cover ${imgClassName}`}
          sizes={sizes}
          quality={quality}
          preload={preload}
        />
      ) : (
        <span className="p-3 text-xs">{label}</span>
      )}
    </div>
  );
}
