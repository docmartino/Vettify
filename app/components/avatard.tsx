interface AvatardOptions {
  avatarUrl: string | null;
  userName: string;
}

export default function Avatar({ avatarUrl, userName }: AvatardOptions) {
  return avatarUrl ? (
    <img
      src={avatarUrl}
      alt={userName}
      className="size-20 rounded-full object-cover"
    />
  ) : (
    <div className="flex size-20 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground text-2xl font-semibold uppercase">
      {userName.charAt(0)}
    </div>
  );
}
