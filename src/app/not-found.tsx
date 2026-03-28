import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-6xl font-bold text-gray-300">404</h1>
      <p className="mt-4 text-xl text-gray-600">Page not found</p>
      <Link
        href="/"
        className="mt-6 px-6 py-3 bg-jse-green text-white rounded-lg hover:bg-emerald-700 transition-colors"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
