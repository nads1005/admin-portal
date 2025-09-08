
import { getSession } from "next-auth/react";

type SessionUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role?: string;
};

export function withAuth({ roles }: { roles: string[] }) {
  return async (context: any) => {
    const session = await getSession(context);
    const user = (session?.user ?? {}) as SessionUser;
    if (!session || !user.role || !roles.includes(user.role)) {
      return {
        redirect: { destination: "/login", permanent: false },
      };
    }
    return { props: { session } };
  };
}
