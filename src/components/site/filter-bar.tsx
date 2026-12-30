"use client";
import { usePathname, useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export interface Filter { name: string; label: string; value: string; options: { value: string; label: string }[] }

/** Keeps filters in the URL, so results can be shared and the back button works. `keep` holds filters set elsewhere on the page. */
export function FilterBar({ search, filters, keep }: { search?: { label: string; value: string }; filters: Filter[]; keep?: Record<string, string> }) {
  const router = useRouter();
  const path = usePathname();
  const [updating, startTransition] = useTransition();
  const current = Object.fromEntries([["q", search?.value ?? ""], ...filters.map((f) => [f.name, f.value])]);
  const [values, setValues] = useOptimistic<Record<string, string>>(current);

  function apply(change: Record<string, string>) {
    const next = { ...values, ...change };
    const query = new URLSearchParams(Object.entries({ ...keep, ...next }).filter(([, v]) => v)).toString();
    startTransition(() => {
      setValues(next);
      router.replace(query ? `${path}?${query}` : path, { scroll: false });
    });
  }

  return (
    <div className="relative mb-8 grid gap-3">
      {search && (
        <form role="search" className="flex gap-3" onSubmit={(e) => { e.preventDefault(); apply({ q: String(new FormData(e.currentTarget).get("q") ?? "").trim() }); }}>
          <input key={search.value} name="q" type="search" defaultValue={search.value} aria-label={search.label} placeholder={search.label} className="min-h-14 w-full min-w-0 rounded border-2 border-forest bg-white px-4" />
          <Button variant="forest">Search</Button>
        </form>
      )}
      <div className="grid gap-3 sm:grid-flow-col sm:auto-cols-fr">
        {filters.map((f) => (
          <select key={f.name} aria-label={f.label} value={values[f.name]} onChange={(e) => apply({ [f.name]: e.target.value })} className="min-h-11 w-full min-w-0 rounded border border-[#aeb7ae] bg-white px-3 text-sm">
            <option value="">{f.label}</option>
            {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        ))}
      </div>
      {/* Sits in the space below, so the results do not jump. */}
      <p role="status" className="absolute top-full mt-1.5 flex items-center gap-2 text-sm text-muted">{updating && <><Spinner />Updating…</>}</p>
    </div>
  );
}
