import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // TODO: replace with real project metadata during configuration conversion
  title: "fastoria-next",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
