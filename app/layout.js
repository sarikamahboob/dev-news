import { DM_Sans, Sora } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
});

export const metadata = {
  title: "Dev News",
  description: "Powered By Dev News",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body
        className={`
          ${dmSans.variable} ${sora.variable} antialiased min-h-screen text-zinc-100`}
      >
        {children}
        <div id="modal-root-content" />
      </body>
    </html>
  );
}
