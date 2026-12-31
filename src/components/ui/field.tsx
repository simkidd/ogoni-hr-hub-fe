import type { ComponentProps } from "react";

export const control = "w-full rounded border bg-white px-3 font-normal";
export const controlBorder = (error?: string) =>
  error ? "border-red-700" : "border-[#aeb7ae]";
type Labelled = { label: string; error?: string };

export function Field({
  label,
  error,
  ...props
}: ComponentProps<"input"> & Labelled) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      {label}
      <input
        className={`${control} min-h-12 dash:min-h-10 [&[type=file]]:py-2 ${controlBorder(error)}`}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}

export function Select({
  label,
  error,
  children,
  ...props
}: ComponentProps<"select"> & Labelled) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      {label}
      <select
        className={`${control} min-h-12 dash:min-h-10 ${controlBorder(error)}`}
        aria-invalid={!!error}
        {...props}
      >
        {children}
      </select>
      {error && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}

export function TextArea({
  label,
  error,
  ...props
}: ComponentProps<"textarea"> & Labelled) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      {label}
      <textarea
        rows={4}
        className={`${control} py-2 ${controlBorder(error)}`}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}
