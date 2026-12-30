import Image from "next/image";

/** Shows a labelled block until there is a real photo to pass as `src`. */
export function Photo({ label, src, className = "" }: { label: string; src?: string; className?: string }) {
  return (
    <div className={`relative flex items-end overflow-hidden bg-mist ${className}`}>
      {src ? <Image src={src} alt={label} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" /> : <span className="p-3 text-xs">{label}</span>}
    </div>
  );
}
