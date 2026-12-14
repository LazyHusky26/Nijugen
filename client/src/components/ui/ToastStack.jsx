// Notifications in the top-right corner; each drains a thin bar until it disappears
export default function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed right-4 top-16 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role={toast.type === "error" ? "alert" : "status"}
          className={`pointer-events-auto relative flex items-start gap-2.5 overflow-hidden rounded-lg border border-text/15 bg-surface py-2.5 pl-3 pr-2 text-sm shadow-lg shadow-black/25 ${
            toast.leaving ? "nj-toast-out" : "nj-toast-in"
          }`}
        >
          <span className={`mt-1.5 h-2 w-2 flex-none rounded-full ${toast.type === "error" ? "bg-red-400" : "bg-accent"}`} />
          <p className="flex-1">{toast.message}</p>
          <button onClick={() => onDismiss(toast.id)} aria-label="Dismiss" className="rounded px-1.5 text-muted transition hover:text-text">
            ×
          </button>
          <span
            className={`nj-drain absolute inset-x-0 bottom-0 h-0.5 origin-left ${toast.type === "error" ? "bg-red-400/70" : "bg-accent/70"}`}
            style={{ animationDuration: `${toast.duration}ms` }}
          />
        </div>
      ))}
    </div>
  );
}
