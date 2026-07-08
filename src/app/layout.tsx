import "./globals.css";
import { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import ToastProvider from "@/providers/toast";
import TanstackQueryProvider from "@/providers/tanstack-query";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Next.js Form Handling",
  description: "Next.js Form Handling with React Hook Form, Zod, Tanstack Query and Server Actions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className="h-full bg-neutral-50">
        <TanstackQueryProvider>
          <ToastProvider />
          {children}
        </TanstackQueryProvider>
      </body>
    </html>
  );
}
