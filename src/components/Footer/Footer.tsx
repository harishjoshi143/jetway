import Container from "@/components/common/Container";
import { FooterIcon } from "@/components/common/Icons";
import Link from "next/link";
import React, { FC } from "react";
import TextAnimation from "../animations/TextAnimation";

type FooterProps = {
  fData: Footer.data;
};
const Footer: FC<FooterProps> = ({ fData }) => {
  if (!fData) return null;

  const socialMedia: { label: string; href: string }[] = Array.isArray(
    fData?.socialLinks
  )
    ? fData?.socialLinks.map(({ url, platform }) => {
        return {
          label: platform,
          href: url,
        };
      })
    : [];

  const contactLinks = [
    {
      label: fData?.contactEmail ?? "hello@jetway.nl",
      href: `mailto:${fData?.contactEmail ?? "hello@jetway.nl"}`,
    },
    {
      label: fData?.contactPhone ?? "+31615218106",
      href: `tel:${fData?.contactPhone ?? "+31615218106"}`,
    },
    ...socialMedia,
  ];

  return (
    <div className="bg-dark z-20 relative text-white pt-[10em] min-h-screen pb-[4em]  flex justify-between flex-col">
      <Container>
        <div className="w-layout-grid footer_layout_list footer-bottom text-[1.3em] md:text-[1.1em]">
          {/* Copyright */}
          <div className="copyright-wrapper font-medium md:col-span-2 flex lg:col-start-1 lg:col-end-4">
            <span>{fData?.copyrightText} |&nbsp;</span>
            <div>
              <Link
                href="/privacy-disclaimer"
                className="link_underline pb-0.5"
              >
                Privacy & Disclaimer
              </Link>
            </div>
          </div>

          {/* Get in touch */}
          <div className="footer_links get_in_touch md:col-span-1 lg:col-start-5 lg:col-end-7 max-md:text-[1.3em]">
            <TextAnimation animateOnScroll={true}>
              <div className="font-bold text-light-blue ">Get in touch</div>
            </TextAnimation>
            {contactLinks.map((link, index) => (
              <Link
                key={index}
                className="footer_links_style link_underline"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Visit our studio */}
          {Array.isArray(fData?.studioAddress) && (
            <div className="footer_links footer_location md:col-span-1 lg:col-start-7 lg:col-end-9 max-md:text-[1.3em]">
              <TextAnimation animateOnScroll={true}>
                <div className="font-bold text-light-blue ">
                  Visit our studio
                </div>
              </TextAnimation>
              <span className="footer_links_style">
                {fData.studioAddress.map((line, i) => (
                  <React.Fragment key={i}>
                    <Link
                      className="link_underline pb-1"
                      target="_blank"
                      href={line.url}
                    >
                      {line.title}
                    </Link>
                    <br />
                  </React.Fragment>
                ))}
              </span>
            </div>
          )}
        </div>
      </Container>

      <Container>
        <div className="md:min-w-[70%] md:w-[70%] md:pt-[10em]">
          <FooterIcon />
        </div>
      </Container>
    </div>
  );
};

export default Footer;
