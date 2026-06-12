import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { EventsStoreProvider } from "@/lib/EventsStore";
import { SurfaceProvider } from "@/lib/SurfaceContext";
import { LiveDraftProvider } from "@/lib/LiveDraftContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = { title: "Calendar Popover Prototype" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="bg-white font-sans text-neutral-900">
        <SurfaceProvider>
          <EventsStoreProvider>
            <LiveDraftProvider>{children}</LiveDraftProvider>
          </EventsStoreProvider>
        </SurfaceProvider>
      </body>
    </html>
  );
}
