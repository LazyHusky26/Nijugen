export default function ErrorMessage({ error }) {
  return (
    <p className="py-10 text-center text-red-400">
      Something went wrong: {error?.message ?? "unknown error"}
    </p>
  );
}
