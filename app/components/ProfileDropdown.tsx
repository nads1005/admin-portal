import { useSession, signOut } from "next-auth/react";

export default function ProfileDropdown() {
  const { data: session } = useSession();
  if (!session || !session.user) return null;
  return (
    <div className="profile-dropdown">
      <span>{session.user.email}</span>
      <span>Role: {(session.user as { role?: string }).role ?? "user"}</span>
      <button onClick={() => signOut()}>Sign out</button>
    </div>
  );
}
