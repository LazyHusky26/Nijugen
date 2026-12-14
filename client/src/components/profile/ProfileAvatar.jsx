// A colored circle with the profile's first letter
export default function ProfileAvatar({ profile, size = "h-8 w-8 text-sm" }) {
  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full font-bold text-white ${size}`}
      style={{ backgroundColor: profile.color, backgroundImage: "linear-gradient(135deg, rgb(255 255 255 / 0.25), transparent 60%)" }}
    >
      {(profile.name || "?").charAt(0).toUpperCase()}
    </span>
  );
}
