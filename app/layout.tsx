import type { Metadata, Viewport } from "next";
import { Gochi_Hand, Host_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { profile } from "@/app/data/profile";
import { siteUrl, yearsOfExperience } from "@/lib/site";
import InkDefs from "@/components/ink/InkDefs";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const stackSans = localFont({
  src: "./fonts/StackSansText-Variable.woff2",
  variable: "--font-stack-sans",
  weight: "200 700",
  display: "swap",
});

const gochi = Gochi_Hand({
  variable: "--font-gochi",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const description = `${profile.name} is a ${profile.role.toLowerCase()} with ${yearsOfExperience()}+ years of React, Next.js and TypeScript in production. ${profile.availability}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name}, ${profile.role} (React, Next.js)`,
    template: `%s | ${profile.name}`,
  },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "profile",
    siteName: profile.name,
    title: `${profile.name}, ${profile.role}`,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name}, ${profile.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fdf6ec",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hostGrotesk.variable} ${stackSans.variable} ${gochi.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <InkDefs />
        {children}
      </body>
    </html>
  );
}
