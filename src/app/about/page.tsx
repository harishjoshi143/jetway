import About from "@/components/about/About";
import Description from "@/components/about/Description";
import Container from "@/components/common/Container";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/Footer/Footer";
import { urlFor } from "@/lib/sanity.image";
import {
  getFooterData,
  getNavbarData,
  getStudioData,
} from "@/services/getData";
import { getMetaData } from "@/services/getMetadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { use } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMetaData("studio");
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
const StudioPage = () => {
  const data = use(getStudioData());
  const nData = use(getNavbarData());
  const fData = use(getFooterData());
  if (!data && !nData) notFound();

  return (
    <>
      <Navbar nData={nData} />
      <div id="aboutpage-wrapper" className="opacity-0">
        <Container>
          <Description description={data?.description} />
          <About data={data} />
        </Container>
      </div>
      <Footer fData={fData} />
    </>
  );
};

export default StudioPage;
