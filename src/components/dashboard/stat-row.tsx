/** Key numbers in the same style as the homepage. */
export function StatRow({ stats, columns = 4 }: { stats: [value: string, label: string][]; columns?: 2 | 4 }) {
  return (
    <dl className={`grid grid-cols-2 gap-y-7 border border-rule bg-white py-7 ${columns === 4 ? "lg:grid-cols-4" : ""}`}>
      {stats.map(([value, label], i) => (
        <div key={label} className={`flex min-w-0 flex-col-reverse justify-end border-rule px-5 sm:px-8 ${i % 2 ? "border-l" : ""} ${i && columns === 4 ? "lg:border-l" : ""}`}>
          <dt className="mt-1 text-sm text-muted">{label}</dt>
          <dd className="font-display text-4xl font-light tracking-[-0.02em] text-forest">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
