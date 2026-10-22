import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Arthavera — Teknologi untuk Masa Depan yang Lebih Baik",
  description: "Kenali PT Arthavera Visi Internasional dan Pondavo, aplikasi pencatatan keuangan yang sedang kami kembangkan untuk keseharian yang lebih baik.",
  applicationName: "Arthavera",
  icons: { icon: "/brand/arthavera-avi.png", apple: "/brand/arthavera-avi.png" },
  openGraph: {
    title: "Arthavera — Teknologi untuk Masa Depan yang Lebih Baik",
    description: "PT Arthavera Visi Internasional. Membangun Pondavo, aplikasi pencatatan keuangan. Coming soon.",
    locale: "id_ID",
    type: "website",
    siteName: "Arthavera",
  },
  twitter: {
    card: "summary",
    title: "Arthavera — Teknologi untuk Masa Depan yang Lebih Baik",
    description: "Kenali Arthavera dan Pondavo, aplikasi pencatatan keuangan yang sedang kami bangun.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" className={`${inter.variable} ${sora.variable} h-full antialiased`}><body className="min-h-full flex flex-col">{children}</body></html>;
}
