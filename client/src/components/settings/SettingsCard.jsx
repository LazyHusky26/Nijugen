// A titled group of settings in a frosted card
export function SettingsCard({ id, title, description, children }) {
  return (
    <section id={id} className="nj-glass scroll-mt-24 rounded-2xl p-5 md:p-6">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
      <div className="mt-4 divide-y divide-text/10">{children}</div>
    </section>
  );
}

// One setting: what it is on the left, its control on the right
export function SettingRow({ title, description, children, disabled = false }) {
  return (
    <div className={`flex items-center justify-between gap-6 py-4 first:pt-0 last:pb-0 transition-opacity ${disabled ? "opacity-50" : ""}`}>
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-sm text-muted">{description}</p>
      </div>
      <div className="flex-none">{children}</div>
    </div>
  );
}
