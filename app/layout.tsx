import "./globals.css";
import Link from "next/link";
//import Header from "./components/Header";
export const metadata = { title: "Streaming Dashboard" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-900 text-white">
        <header className="fixed top-0 left-0 right-0 bg-black/60 backdrop-blur z-50">
          <div className="max-w-7xl mx-auto px-4 py-3 ">
            <Link href="/" className="text-white font-bold text-xl">
              MyStream
            </Link>
            <nav className="space-x-4">
              <Link href="/">Home</Link>
              <a>Browse</a>
            </nav>
          </div>
        </header>
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}




