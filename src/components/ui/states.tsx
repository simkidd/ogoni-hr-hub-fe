import { Spinner } from "./spinner";

export const Loading = ({ label = 'Loading…' }: { label?: string }) => <p role="status" className="flex items-center gap-3 border border-line bg-white p-6"><Spinner className="size-5 text-forest" />{label}</p>;
export const Empty = ({ title, hint }: { title: string; hint: string }) => <div className="border border-line bg-white p-6"><h2 className="font-bold">{title}</h2><p>{hint}</p></div>;
export const ErrorState = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <div role="alert" className="border border-red-300 bg-red-50 p-6"><p>{message}</p>{onRetry && <button className="mt-2 underline" onClick={onRetry}>Try again</button>}</div>
);
export const Status = ({ tone = 'ok', children }: { tone?: 'ok' | 'wait' | 'bad'; children: React.ReactNode }) => (
  <span className={`rounded-lg px-2 py-1 font-mono text-[11px] ${{ ok: 'bg-mint', wait: 'bg-amber-100', bad: 'bg-red-100' }[tone]}`}>{children}</span>
);
