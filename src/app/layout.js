import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.URL || "http://localhost:3000");

const siteTitle = "Our Little World";
const title = "Our Little World — Month 2 is now available!";
const description =
  "Month 2 is now open! Walk through the gates and collect our newest memories — My House, Luneta Park, Noo Bar, The Penthouse, Our Away Bati, and New Year's Eve oncall.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteTitle,
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: siteTitle,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-month2.png",
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "Our Little World — Month 2 is now available!",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-month2.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
