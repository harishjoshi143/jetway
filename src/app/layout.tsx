import SmoothScrollSetup from "@/components/animations/SmoothScroll";
import Footer from "@/components/Footer/Footer";
import { getFooterData, getNavbarData } from "@/services/getData";
import type { Metadata } from "next";
import "./globals.css";
import "./style.css";
import Navbar from "@/components/common/Navbar";
import ClientLayout from "@/components/common/ClientLayout";
import { NavProvider } from "@/components/context/NavChangeProvider";
import BarbaProvider from "@/components/context/BarbaProvider";
// import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "Jetway | Shaping brands that own their space",
  description:
    "We work with brands rooted in the physical world, across business, culture, and the public space. Where presence matters, we make it count.",
  openGraph: {
    title: "Our work",
    description:
      "We work with brands rooted in the physical world, across business, culture, and the public space. Where presence matters, we make it count.",
    type: "website",
    url: "https://www.jetway.nl",
    images: [
      {
        url: "https://www.jetway.nl",
        alt: "Our work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our work",
    description:
      "We work with brands rooted in the physical world, across business, culture, and the public space. Where presence matters, we make it count.",
    images: ["https://www.jetway.nl"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  verification: {
    google: "G-JC586MSSLB",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link href="./icon.png" rel="shortcut icon" type="image/x-icon"></link>
      <link href="./apple-icon.png" rel="apple-touch-icon"></link>
      <body className="bg-light-blue antialiased">
        <ClientLayout>
          <NavProvider>
            <SmoothScrollSetup />
            <div className="header-overlay pointer-events-none fixed z-10 w-full h-screen bg-black"></div>
            <div className="relative z-[19]">{children}</div>
          </NavProvider>
        </ClientLayout>
      </body>
    </html>
  );
}
