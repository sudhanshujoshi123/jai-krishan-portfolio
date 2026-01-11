import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
})

export const metadata: Metadata = {
  title: "Jai Krishan | Networking Engineer & IT Manager",
  description:
    "Jai Krishan is a senior Networking Engineer and IT Manager at Naini Papers Limited with expertise in enterprise infrastructure and network security.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900`}>
        {children}
      </body>
    </html>
  )
}
