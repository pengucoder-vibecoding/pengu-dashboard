import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pengu Dashboard · Admin dashboard template",
  description: "Open-source admin dashboard template built with Next.js and Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
