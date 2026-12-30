import Image from "next/image";

/** Fills the whole screen while a page or the signed-in user loads. Waits a moment first, so quick pages do not flash it. */
export const PageLoading = () => (
  <div
    role="status"
    className="grid min-h-dvh animate-appear place-content-center justify-items-center bg-paper"
  >
    <Image
      src="/logos/ogoni-hr-logo.png"
      alt=""
      width={128}
      height={128}
      loading="eager"
    />
    <p
      aria-hidden
      className="font-display text-2xl font-bold tracking-[-0.03em] text-forest"
    >
      OGONI HR HUB
    </p>
    <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-mist">
      <div className="h-full w-2/5 animate-slide rounded-full bg-gold motion-reduce:w-full motion-reduce:animate-none" />
    </div>
    <span className="sr-only">Loading…</span>
  </div>
);
