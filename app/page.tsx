import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to Make It
        </h1>
        <p className="text-center text-lg mb-8">
          Next.js + TypeScript + Tailwind CSS + Better Auth + Neon PostgreSQL
        </p>
        <div className="mt-8 text-center space-y-4">
          <div className="flex gap-4 justify-center">
            <Link
              href="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
            >
              Sign In / Sign Up
            </Link>
            <Link
              href="/dashboard"
              className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-6 rounded-md transition-colors"
            >
              Dashboard
            </Link>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-8">
            Get started by editing <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">app/page.tsx</code>
          </p>
        </div>
      </div>
    </main>
  );
}

