"use client";
import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type ComponentProps } from "react";
import { control, controlBorder } from "./field";
import { Tooltip } from "@/components/ui/tooltip";

/** A password box with a button to show what was typed. */
export function PasswordField({
  label,
  error,
  ...props
}: Omit<ComponentProps<"input">, "id" | "type"> & {
  label: string;
  error?: string;
}) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <div className="grid gap-1.5 text-sm font-semibold">
      <label htmlFor={id}>{label}</label>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          className={`${control} min-h-12 dash:min-h-10 pr-12 ${controlBorder(error)}`}
          aria-invalid={!!error}
          {...props}
        />
        <Tooltip text={shown ? "Hide" : "Show"}>
          <button
            type="button"
            aria-label={`${shown ? "Hide" : "Show"} ${label.toLowerCase()}`}
            onClick={() => setShown(!shown)}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded text-muted hover:text-forest"
          >
            <Icon aria-hidden className="size-5" />
          </button>
        </Tooltip>
      </div>
      {error && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {error}
        </span>
      )}
    </div>
  );
}
