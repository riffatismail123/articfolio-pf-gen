import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} relative antialiased`}>
        {/* Fixed Background Layer */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="mesh-blob blob-primary" />
          <div className="mesh-blob blob-secondary" />
          <div className="mesh-blob blob-tertiary" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}