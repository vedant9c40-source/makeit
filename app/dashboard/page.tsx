import { getSession } from "@/lib/auth-server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full">
        <h1 className="text-4xl font-bold text-center mb-8">
          Dashboard
        </h1>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
          <p className="text-lg mb-4">
            Welcome, {session.user.email || session.user.name}!
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            You are successfully authenticated.
          </p>
        </div>
      </div>
    </main>
  );
}

