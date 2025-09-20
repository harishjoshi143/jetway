import client from "@/sanity/sanityClient";

//function to get navbar data
export const getNavbarData = async (): Promise<navbar> => {
  const query = `*[_type == "navbar"][0]{
  menuItems[]{
    slug,
    title
  }}`;
  return await client.fetch(query);
};

//function to get footer data
export const getFooterData = async (): Promise<Footer.data> => {
  const query = `*[_type == "footer"][0]{
    copyrightText,
    logoText,
    studioAddress[] {
      title,
      url
    },
    socialLinks[] {
      platform,
      url
    },
    contactEmail,
    contactPhone,
    title
  }`;
  return await client.fetch(query);
};

//function to get homepage data
export const getHomepageData = async (): Promise<homePage> => {
  const query = `*[_type == "homepage"][0]{
    "heroVideo": heroVideo.asset->url,
    heroText,
    aboutText,
    bottomText,
    aboutLinks[]{
    title,
    url
    },
    featuredProjects[]->{
    _id,
      title,
    "slug": slug.current,
    tags,
    year,
    featuredmedia{
      "media": media.asset->url,
      type
    }
    }
  }`;
  return await client.fetch(query);
};

export const getContactData = async (): Promise<ContactPage.data> => {
  const query = `*[_type == "contact"][0]{
 contactDescription,
 contactLinks[]{
 title,
 url
 },
 contactBelowLinks
  }`;
  return client.fetch(query);
};

export const getPrivacyDisclaimerData = async (): Promise<Disclaimer> => {
  const query = `*[_type == "disclaimer"][0]{
  disclaimerText,
  sections[]{
  title,
  body
  }
  }`;
  return client.fetch(query);
};

export const getProjectsData = async (): Promise<Project[] | null> => {
  const query = `*[_type == "project"]{
    _id,
    title,
    "slug": slug.current,
    featuredmedia{
      "media": media.asset->url,
      type
    },
    images[]{
      "url": asset->url,
      alt
    },
    description,
    client,
    year,
    isFeatured,
    tags
  } | order(_createdAt desc)`;

  const data = await client.fetch(query);
  if (!data) {
    return [];
  }
  return data;
};

export const getSingleProjectData = async (slug: string): Promise<Project> => {
  const query = `*[_type == "project" && slug.current == "${slug}"][0]{
    _id,
    title,
    heroText,
    "slug": slug.current,
    featuredmedia{
      "media": media.asset->url,
      type
    },
    images[]{
      media{
      "url": asset->url
      },
      alt,
      isPortrait,
      type
    },
    description,
    client,
    year,
    isFeatured,
    tags,
    services{
    title,
    items[]
    },
    credits{
    title,
    items[]
    },
    tellMoreDescription,
    recoginition[]{
      text,
      url
    }
  }`;

  return await client.fetch(query);
};

export const getStudioData = async (): Promise<studioPage> => {
  const query = `*[_type == "studio"][0]{
    description[],
    infoBlocks[]{
    title,
    items[]
    }
  }`;
  return await client.fetch(query);
};
