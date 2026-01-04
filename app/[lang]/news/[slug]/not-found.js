"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NewsNotFound() {
  const pathname = usePathname();

  const pathParts = pathname.split("/");
  const slug = pathParts[pathParts.length - 1];
  const lang = pathParts[1] || "en";

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-6xl font-bold text-white mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-4">News Not Found</h2>
      <p className="text-zinc-400 mb-2">
        This News with <span className="font-semibold text-white">{slug}</span>{" "}
        id was not found!
      </p>
      <p className="text-zinc-500 text-sm mb-8">
        The news article you are looking for does not exist.
      </p>
      <Link
        href={`/${lang}`}
        className="px-6 py-3 rounded-lg bg-cyan-300/10 border border-cyan-300/20 text-cyan-200 hover:bg-cyan-300/20 transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
}
