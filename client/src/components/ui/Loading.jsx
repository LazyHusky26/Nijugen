// A small spinner for waiting on something that has no better placeholder
export default function Loading({ label = "Loading" }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-sm text-muted">
      <span className="h-7 w-7 animate-spin rounded-full border-2 border-text/15 border-t-accent" />
      {label}
    </div>
  );
}
