//Common Interface for Sanity
interface sanityResponse {
  _type?: string;
  _id?: string;
  _updatedAt?: string;
  _rev?: string;
  _createdAt?: string;
}

namespace Footer {
  interface data extends sanityResponse {
    copyrightText: string;
    logoText: string;
    studioAddress: { title: string; url: string }[];
    socialLinks: { platform: string; url: string }[];
    contactEmail: string;
    contactPhone: string;
    title: string;
  }
}

interface homePage extends sanityResponse {
  title: string;
  heroVideo: string;
  heroTitle: string;
  bottomText: string;
  heroThumbnail: { _type: string; asset: any };
  aboutText: string;
  aboutImages: any[];
  featuredProjects: any[];
  heroText: string;
  featuredProjects: {
    _id: string;
    title: string;
    slug: string;
    tags: string;
    featuredmedia: { media: string; type: string };
  }[];
  aboutLinks: { title: string; url: string }[];
}

interface navbar extends sanityResponse {
  menuItems: { slug: string; title: string }[];
}

interface AboutPage extends sanityResponse {
  disclaimerText: string;
  disclaimerDesc: string;
}
type sectionRichtext = {
  title: string;
  body: {
    _type: string;
    children: {
      _type: string;
      text: string;
      marks: string[];
    }[];
  };
};

namespace ContactPage {
  interface data extends sanityResponse {
    contactDescription: string;
    contactLinks: { title: string; url: string }[];
    contactBelowLinks: { label: string; href: string }[];
  }

  type contactLinks = {
    title: string;
    url: string;
  }[];

  type contactBelowLinks = {
    title: string;
    _key: string;
    items: {
      title: string;
      url: string;
      _key: string;
    }[];
  }[];
}

interface WorkCardProps {
  projectsData: Project[];
}

type PromisePageProps = {
  params: Promise<{ slug: string }>;
};

interface Project extends sanityResponse {
  year: number;
  tags: string[];
  slug: string;
  heroText: string;
  featuredmedia: {
    type: string;
    media: string;
  };
  images: MediaItem[];
  client: string;
  isFeatured: boolean;
  title: string;
  description: string;
  tellMoreDescription: string;
  services: { title: string; items: string[] };
  credits: { title: string; items: string[] };
  recoginition: { text: string; url: string }[];
}

type MediaItem = {
  type?: "image" | "video";
  url?: string;
  src?: string;
  isPortrait: boolean;
  media?: {
    url?: string;
    _type: string;
  };
};
type WorkDescriptionProps = {
  data: {
    title: string;
    description: string;
    moreDescription: string;
    images: MediaItem[];
    gridClass: string;
    tellMoreDescription: string;
    services: { title: string; items: string[] };
    credits: { title: string; items: { text: string; url: string }[] };
    recoginition: { text: string; url: string }[];
  };
};

interface LinkItem {
  href?: string;
  text?: string;
  title: string;
  url?: string;
}

interface ContactLinksProps {
  links: LinkItem[];
  className?: string;
  rotateArrow?: boolean;
  backword?: boolean;
}

interface Disclaimer extends sanityResponse {
  disclaimerText: string;
  sections: sectionRichtext[];
}

interface studioPage extends sanityResponse {
  description?: string[];
  infoBlocks?: {
    title: string;
    items: { text: string; url: string }[];
  }[];
}
