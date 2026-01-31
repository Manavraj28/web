import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "The Spicy Affair | Korean Street Food in Ahmedabad",
  description: "Bold Korean street food in Ahmedabad. Fresh bao, ramen, dim sum, and Korean corn dogs. Walk-ins and takeaway available. Love at first bite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
