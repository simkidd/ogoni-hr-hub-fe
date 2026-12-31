import { Button } from "./button";

/** The message on every error page. The home link reloads the site, which clears whatever went wrong. */
export const PageError = ({ onRetry }: { onRetry: () => void }) => (
  <div>
    <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">
      This page could not load
    </h1>
    <p className="mt-3 mb-6 text-muted">
      Something went wrong. Please try again in a moment.
    </p>
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Button type="button" variant="forest" onClick={onRetry}>
        Try again
      </Button>
      <a
        href="/"
        className="font-semibold text-forest underline underline-offset-4"
      >
        Go to the home page
      </a>
    </div>
  </div>
);
