import { useState } from "react";

const COLORS = ["#8b5cf6", "#ec4899", "#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6"];

export default function ProfileForm({ onCreate, onCancel }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await onCreate({ name, color });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-72 flex-col gap-4 rounded-xl bg-surface p-5">
      <input
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={24}
        placeholder="Profile name"
        className="rounded-lg bg-bg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent"
      />
      <div className="flex flex-wrap gap-2">
        {COLORS.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => setColor(c)}
            aria-label={`Color ${c}`}
            className={`h-8 w-8 rounded-full ${color === c ? "ring-2 ring-white" : ""}`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="flex-1 rounded-lg bg-accent py-2 text-sm font-semibold text-white">
          Create
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-lg bg-bg px-4 py-2 text-sm">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
