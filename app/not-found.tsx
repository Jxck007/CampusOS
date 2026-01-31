import Link from "next/link";
import { GraduationCap, Home, LogIn } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 bg-slate-50">
      <div className="text-center max-w-md">
        <GraduationCap className="h-16 w-16 mx-auto text-primary-600 mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Page not found</h1>
        <p className="text-slate-600 mb-6">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-primary-600 px-4 py-2.5 text-sm font-medium text-primary-600 hover:bg-primary-50"
          >
            <LogIn className="h-4 w-4" />
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
