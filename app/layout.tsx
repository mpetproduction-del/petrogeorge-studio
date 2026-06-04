import type { Metadata } from "next"
import { Instrument_Serif, Inter, Geist_Mono } from "next/font/google"
import "./globals.css"

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Petrogeorge Studio — Brand & Web Design",
  description:
    "Petrogeorge Studio is a brand and web design studio. Identity and websites for businesses that care how they look. Fully remote.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F4F5] text-[#0a0a0a]">
        {children}
      </body>
    </html>
  )
}
