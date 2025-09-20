import Navbar from "@/components/common/Navbar";
import Footer from "@/components/Footer/Footer";
import WorkCard from "@/components/WorkCard";
import { urlFor } from "@/lib/sanity.image";
import {
  getFooterData,
  getNavbarData,
  getProjectsData,
} from "@/services/getData";
import { getMetaData } from "@/services/getMetadata";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMetaData("work");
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
export default async function WorkPage() {
  const [nData, projects, fData] = await Promise.all([
    getNavbarData(),
    getProjectsData(),
    getFooterData(),
  ]);

  // const projects = await getProjectsData();
  if (!projects) return null;
  return (
    <>
      <Navbar nData={nData} />
      <WorkCard projectsData={projects} />
      <Footer fData={fData} />
    </>
  );
}
