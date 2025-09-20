import Container from "@/components/common/Container";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/Footer/Footer";
import PrivacyContent from "@/components/privacy/PrivacyContent";
import { urlFor } from "@/lib/sanity.image";
import {
  getFooterData,
  getNavbarData,
  getPrivacyDisclaimerData,
} from "@/services/getData";
import { getMetaData } from "@/services/getMetadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { use } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMetaData("disclaimer");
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

const Privacypage = () => {
  const data = use(getPrivacyDisclaimerData());
  const nData = use(getNavbarData());
  const fData = use(getFooterData());
  if (!data && !nData && fData) notFound();

  return (
    <>
      <Navbar nData={nData} />
      <div className="bg-dark py-[10em]">
        <Container>
          <PrivacyContent data={data} />
        </Container>
      </div>
      <Footer fData={fData} />
    </>
  );
};

export default Privacypage;
