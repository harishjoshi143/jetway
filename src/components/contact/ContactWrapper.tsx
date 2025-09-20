"use client";
import React, { useEffect } from "react";
import Container from "../common/Container";
import TextAnimation from "../animations/TextAnimation";
import ContactLinks from "../common/ContactLinks";
import FooterInfo from "../Footer/FooterInfo";
import gsap from "gsap";

const ContactWrapper = ({ data }: any) => {
  useEffect(() => {
    gsap.to("#contactpage-wrapper", {
      opacity: 1,
      duration: 1.3,
      delay: 0.7,
      ease: "none",
    });

    gsap.set("nav", {
      opacity: 1,
    });
  }, []);
  return (
    <>
      <Container>
        <div className="pt-[10em]">
          <div className="max-w-[65em]">
            <div className="mb-[2em]">
              <TextAnimation animateOnScroll={false} delay={0.5}>
                <h1 className="font-avant-garde tracking-[-0.03em] leading-[1] text-[2.95em] sm:text-[3em] font-medium text-light-blue ">
                  {data?.contactDescription ?? ""}
                </h1>
              </TextAnimation>
            </div>
            <ContactLinks
              links={data?.contactLinks ? data?.contactLinks : []}
            />
          </div>
          <FooterInfo
            links={data?.contactBelowLinks ? data?.contactBelowLinks : []}
          />
        </div>
      </Container>
    </>
  );
};

export default ContactWrapper;
