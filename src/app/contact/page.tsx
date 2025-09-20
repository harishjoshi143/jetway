import TextAnimation from "@/components/animations/TextAnimation";
import ContactLinks from "@/components/common/ContactLinks";
import Container from "@/components/common/Container";
import Navbar from "@/components/common/Navbar";
import ContactWrapper from "@/components/contact/ContactWrapper";
import Footer from "@/components/Footer/Footer";
import FooterInfo from "@/components/Footer/FooterInfo";
import { urlFor } from "@/lib/sanity.image";
import {
  getContactData,
  getFooterData,
  getNavbarData,
} from "@/services/getData";
import { getMetaData } from "@/services/getMetadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { use } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMetaData("about");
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
const ContactPage = () => {
  const data = use(getContactData());
  const nData = use(getNavbarData());
  const fData = use(getFooterData());
  if (!data && !nData) notFound();

  return (
    <>
      <Navbar nData={nData} />
      <div className="bg-dark">
        <div className="opacity-0" id="contactpage-wrapper">
          <ContactWrapper data={data} />
        </div>
      </div>
      <Footer fData={fData} />
    </>
  );
};

export default ContactPage;
