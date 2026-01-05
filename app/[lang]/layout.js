import Header from "@/components/common/Header";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary } from "./disctionaries";

// Generate static params for valid languages
export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "bn" }];
}

export default async function Layout({ children, params }) {
  const { lang } = await params;

  // Validate language
  const validLangs = ["en", "bn"];
  if (!validLangs.includes(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-32 top-10 h-80 w-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--glow-strong), transparent 70%)",
          }}
        ></div>
        <div
          className="absolute right-0 top-52 h-72 w-72 rounded-full"
          style={{
            background: "radial-gradient(circle, var(--glow), transparent 70%)",
          }}
        ></div>
        <div className="noise absolute inset-0"></div>
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Header dictionary={dictionary} />
        {children}
      </div>
    </div>
  );
}
