// A colored circle with the profile's first letter
export default function ProfileAvatar({ profile, size = "h-8 w-8 text-sm" }) {
  return (
    <span
      className={`flex flex-none items-center justify-center rounded-full font-bold text-white ${size}`}
      style={{ backgroundColor: profile.color }}
    >
      {profile.name.charAt(0).toUpperCase()}
    </span>
  );
}
