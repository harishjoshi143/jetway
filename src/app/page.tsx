import AboutAgency from "@/components/about/AboutAgency";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/homepage/Hero";
import RecentWork from "@/components/homepage/RecentWork";
import Showreel from "@/components/Showreel";
import { urlFor } from "@/lib/sanity.image";
import {
  getFooterData,
  getHomepageData,
  getNavbarData,
} from "@/services/getData";
import { getMetaData } from "@/services/getMetadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMetaData("homepage");
  if (!data) {
    return {};
  }
  const title = data?.seo?.title ?? "Jetway";
  const description = data?.seo?.description ?? "Jetway — creative agency.";
  const images = data?.seo?.ogImage
    ? [urlFor(data.seo.ogImage).width(1200).height(630).url()]
    : [];

  return {
    title,
    description,
    keywords: data?.seo?.keywords,
    openGraph: { title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export default async function Home() {
  // const homepageData = await getHomepageData();
  const [nData, homepageData, fData] = await Promise.all([
    getNavbarData(),
    getHomepageData(),
    getFooterData(),
  ]);
  if (!homepageData) return notFound();

  return (
    <div id="homepage-wrapper" className="opacity-0">
      <Navbar nData={nData} />
      <Hero />
      <Showreel data={homepageData} />
      <RecentWork data={homepageData} />
      <AboutAgency data={homepageData} />
      <Footer fData={fData} />
    </div>
  );
}
