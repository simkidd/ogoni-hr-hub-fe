import { Header } from "./header";

/** Step-by-step forms: one narrow column and no menu, so people finish what they started. */
export function FocusShell({ label, actions, children }: { label: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <Header label={label}>{actions}</Header>
      <div className="mx-auto max-w-4xl"><main className="page">{children}</main></div>
    </>
  );
}
