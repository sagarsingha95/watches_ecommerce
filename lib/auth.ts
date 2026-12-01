import "server-only";
import { verifySession } from "@/lib/session";

export async function requireAdmin() {
  const session = await verifySession();

  if (!session) {
    return {
      authorized: false as const,
      status: 401,
      message: "Authentication required",
    };
  }

  if (session.user.role !== "ADMIN") {
    return {
      authorized: false as const,
      status: 403,
      message: "Admin access required",
    };
  }

  return {
    authorized: true as const,
    user: session.user,
  };
}