import Navbar from "@/components/common/Navbar";
import Footer from "@/components/Footer/Footer";
import WorkDetailHero from "@/components/work/WorkDetailHero";
import { urlFor } from "@/lib/sanity.image";
import {
  getFooterData,
  getNavbarData,
  getProjectsData,
  getSingleProjectData,
} from "@/services/getData";
import { getMetaDataSingleWork } from "@/services/getMetadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { use } from "react";
export async function generateMetadata({
  params,
}: PromisePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getMetaDataSingleWork(slug);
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

export const generateStaticParams = async () => {
  try {
    const projects = await getProjectsData();
    if (Array.isArray(projects) && projects.length > 0) {
      return projects.map((project) => ({ slug: project?.slug }));
    }
  } catch (error) {
    console.log(error);
  }
};
export default function CardsSlug({ params }: PromisePageProps) {
  const { slug } = use(params);
  const pageData = use(getSingleProjectData(slug));
  const nData = use(getNavbarData());
  const fData = use(getFooterData());
  if (!pageData && !nData && fData) notFound();

  return (
    <>
      <Navbar nData={nData} />
      <WorkDetailHero
        slug={slug}
        heading={pageData?.heroText ?? ""}
        data={pageData}
      />

      <Footer fData={fData} />
    </>
  );
}
