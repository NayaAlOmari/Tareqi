import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar"; // تأكد من مطابقة المسار لمكان ملف Sidebar.tsx

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "طريقي | لتعليم القيادة والدروس العملية",
  description: "منصة طريقي لتعليم القيادة، إشارات المرور، الأسئلة النظرية، والفحص العملي",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-dvh overflow-hidden antialiased`}
    >
      <body className="h-dvh w-full overflow-hidden bg-[#FAF6F0] text-[#2C1E14] font-sans">
        <div className="flex flex-col lg:flex-row h-full w-full overflow-hidden">
          <Sidebar />
          <main className="flex-1 min-w-0 h-full overflow-y-auto lg:pr-72">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}