import { Suspense } from "react";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/session";
import LogoutButton from "@/components/auth/LogoutButton";

function DashboardFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <p className="text-gray-600">Loading your dashboard...</p>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const result = await verifySession();

  if (!result) {
    redirect("/login");
  }

  const user = result.user;

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-900">
          Customer Dashboard
        </h1>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Welcome, {user.name}!
          </h2>

          <p className="mt-2 text-gray-600">
            Email: {user.email}
          </p>

          <p className="mt-4 text-sm text-green-700">
            You are successfully authenticated.
          </p>

          <div className="mt-6">
            <LogoutButton />
          </div>
        </div>
      </div>
    </main>
  );
}