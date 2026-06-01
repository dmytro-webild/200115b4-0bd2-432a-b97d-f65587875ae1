import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Lato } from "next/font/google";



export const metadata: Metadata = {
  title: 'Independent Car Specialists ICS | Precision Auto Repair & Maintenance',
  description: 'Experience dealership-quality auto repair and maintenance without the premium price tag. Independent Car Specialists (ICS) offers advanced diagnostics, performance tuning, and expert mechanical repairs for high-end vehicles.',
  openGraph: {
    "title": "Independent Car Specialists ICS",
    "description": "Precision Auto Repair & Maintenance for Premium Vehicles",
    "url": "https://www.independentcarspecialists.com",
    "siteName": "Independent Car Specialists ICS",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/retro-vhs-packaging-indoors_23-2150172435.jpg",
        "alt": "Luxury car in a modern workshop"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Independent Car Specialists ICS",
    "description": "Precision Auto Repair & Maintenance for Premium Vehicles",
    "images": [
      "http://img.b2bpic.net/free-photo/retro-vhs-packaging-indoors_23-2150172435.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${lato.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
