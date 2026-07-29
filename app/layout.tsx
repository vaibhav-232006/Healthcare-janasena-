import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Health Is Mine",
  description: "AI-powered medical report analysis platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="navbar">
          <a href="/" className="brand">Your Health Is Mine</a>
          <a href="#about-us" className="nav-link">About Us</a>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="footer">
          <hr className="divider" />
          <p>Developer: Gogana Bala Venkata Vaibhav</p>
          <p>
            Email: <a href="mailto:goganabalavenkatavaibhav@gmail.com">goganabalavenkatavaibhav@gmail.com</a>
          </p>
        </footer>
      </body>
    </html>
  );
}
