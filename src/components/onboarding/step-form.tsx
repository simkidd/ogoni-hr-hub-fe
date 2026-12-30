import { Button } from "@/components/ui/button";

/** The frame around every onboarding step: progress, title, two columns of fields and the actions. */
export function StepForm({
  steps,
  current,
  title,
  intro,
  pending,
  error,
  back,
  submitLabel = "Continue",
  onSubmit,
  children,
}: {
  steps: string[];
  current: string;
  title: string;
  intro: string;
  pending: boolean;
  error?: Error | null;
  back?: React.ReactNode;
  submitLabel?: string;
  onSubmit: React.FormEventHandler;
  children: React.ReactNode;
}) {
  const at = steps.indexOf(current);
  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-7">
      <ol className="grid grid-flow-col auto-cols-fr gap-2 text-sm">
        {steps.map((step, i) => (
          <li
            key={step}
            aria-current={i === at ? "step" : undefined}
            className={`border-t-4 pt-2 ${i === at ? "border-gold font-semibold" : i < at ? "border-forest" : "border-rule text-muted"}`}
          >
            {step}
          </li>
        ))}
      </ol>
      <div>
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mt-2 text-muted">{intro}</p>
      </div>
      <div className="grid items-start gap-5 border border-rule bg-white p-5 sm:grid-cols-2 sm:p-8">
        {children}
      </div>
      {error && (
        <p role="alert" className="text-red-700">
          {error.message}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        {back}
        <Button disabled={pending}>{pending ? "Saving…" : submitLabel}</Button>
      </div>
    </form>
  );
}
