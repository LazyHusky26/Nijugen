// The profile's picture, or a colored circle with its first letter when it has none
export default function ProfileAvatar({ profile, size = "h-8 w-8 text-sm" }) {
  if (profile.avatar) {
    return <img src={`/api/uploads/${profile.avatar}`} alt="" className={`flex-none rounded-full bg-surface object-cover ${size}`} />;
  }
  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full font-bold text-white ${size}`}
      style={{ backgroundColor: profile.color, backgroundImage: "linear-gradient(135deg, rgb(255 255 255 / 0.25), transparent 60%)" }}
    >
      {(profile.name || "?").charAt(0).toUpperCase()}
    </span>
  );
}
