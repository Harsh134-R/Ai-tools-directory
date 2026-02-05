import "./globals.css";
import Navbar from "@/components/Navbar";
import ThemeProvider from "@/components/ThemeProvider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Tools Directory - Discover the Best AI Tools",
  description: "A curated directory of the best AI tools by category, pricing, and use case. Find the perfect AI solution for your needs.",
  keywords: ["AI tools", "artificial intelligence", "AI directory", "machine learning", "AI software"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <footer className="border-t py-6 md:py-0">
              <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4">
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                  Built with ❤️ using Next.js 16 and Tailwind CSS
                </p>
                {/* <div className="flex gap-4 text-sm text-muted-foreground">
                  <a href="#" className="hover:text-primary transition-colors">Privacy</a>
                  <a href="#" className="hover:text-primary transition-colors">Terms</a>
                  <a href="#" className="hover:text-primary transition-colors">Contact</a>
                </div> */}
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}