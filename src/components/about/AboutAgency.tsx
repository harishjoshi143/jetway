import React, { FC } from "react";
import Container from "../common/Container";

import ContactLinks from "@/components/common/ContactLinks";
import { Links } from "../common/Helper";
import TextAnimation from "../animations/TextAnimation";

const AboutAgency: FC<{ data: homePage }> = ({ data }) => {
  return (
    <div className="bg-dark pb-[10em] pt-[5em]">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-x-[4em] gap-y-[4em] auto-cols-fr">
          <TextAnimation>
            <div className="tracking-[-0.03em] font-avant-garde text-[1.7em] font-medium leading-[1.2] text-light-blue">
              <p>About us</p>
            </div>
          </TextAnimation>
          <div className="row-span-1 col-span-3 text-light-blue">
            <TextAnimation animateOnScroll>
              <h1 className="text-[3em] font-avant-garde leading-[1.1] tracking-[-.03em] font-medium mb-[4rem]">
                {data?.aboutText ?? ""}
              </h1>
            </TextAnimation>
            {data?.aboutLinks && data?.aboutLinks.length > 0 && (
              <ContactLinks links={data?.aboutLinks} />
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default AboutAgency;
