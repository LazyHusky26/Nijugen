// A titled group in a settings panel, separated by a hairline
export default function Section({ title, children }) {
  return (
    <section className="border-t border-text/10 py-5 first:border-t-0 first:pt-0">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}
