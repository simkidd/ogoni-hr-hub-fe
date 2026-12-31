"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextArea } from "@/components/ui/field";

export interface Choice<Status extends string> {
  status: Status;
  label: string;
  /** Asks for a note before the decision is sent. */
  note?: { label: string; required: boolean };
}

/** The buttons at the bottom of a side panel. The first choice is the main one and the last one says no. */
export function Decision<Status extends string>({
  choices,
  pending,
  onDecide,
}: {
  choices: Choice<Status>[];
  /** The decision being saved. */
  pending?: Status;
  onDecide: (status: Status, note: string) => void;
}) {
  const [chosen, setChosen] = useState<Choice<Status> | null>(null);
  const frame = "border-t border-rule px-5 py-4 sm:px-6";
  if (chosen?.note)
    return (
      <form
        className={`${frame} grid gap-3.5`}
        onSubmit={(e) => {
          e.preventDefault();
          onDecide(
            chosen.status,
            String(new FormData(e.currentTarget).get("note") ?? "").trim(),
          );
        }}
      >
        <TextArea
          label={chosen.note.label}
          name="note"
          required={chosen.note.required}
          maxLength={1000}
          autoFocus
        />
        <div className="flex gap-2.5">
          <Button
            variant="forest"
            className="flex-1"
            pending={pending === chosen.status}
          >
            {chosen.label}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!!pending}
            onClick={() => setChosen(null)}
          >
            Cancel
          </Button>
        </div>
      </form>
    );
  return (
    <div className={`${frame} flex flex-wrap gap-2.5`}>
      {choices.map((choice, i) => {
        const last = i === choices.length - 1;
        return (
          <Button
            key={choice.status}
            type="button"
            variant={i ? "outline" : "primary"}
            className={
              i === 0
                ? "flex-1 max-sm:basis-full"
                : last
                  ? "!border-transparent !px-3 !text-red-800 hover:!bg-red-50"
                  : "!px-5 max-sm:flex-1"
            }
            pending={pending === choice.status}
            disabled={!!pending}
            onClick={() =>
              choice.note ? setChosen(choice) : onDecide(choice.status, "")
            }
          >
            {choice.label}
          </Button>
        );
      })}
    </div>
  );
}
