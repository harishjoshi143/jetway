import Link from "next/link";
import TextAnimation from "../animations/TextAnimation";

const FooterInfo = ({ links }: any) => {
  return (
    <div className="w-full">
      <div className="contact_grid">
        {/* VISIT SECTION */}
        {Array.isArray(links) &&
          links.length > 0 &&
          links.map((link, index) => (
            <div
              className="contact_grid-item flex flex-col text-light-blue gap-0"
              key={link._key}
            >
              <div
                style={{ willChange: "width" }}
                className="border footer-link-above-line border-light-blue w-[0%] mb-[1.5rem]"
              ></div>
              <TextAnimation animateOnScroll={true} delay={0.6 + 0.1 * index}>
                <h3 className="font-avant-garde font-bold text-[1.3rem] md:text-[1.4375em] leading-[1.3]">
                  {link.title}
                </h3>
              </TextAnimation>
              <div className="flex flex-col justify-start items-start gap-[0.4rem] mt-[1rem]">
                {link.items.map((address: any, index: number) => (
                  <TextAnimation
                    key={index}
                    animateOnScroll={true}
                    delay={0.6 + 0.1 * index}
                  >
                    <Link
                      key={address._key}
                      href={`${address.url}`}
                      className="footerInfo_style link_underline text-[2em] md:text-[1.755em]"
                    >
                      {address.title}
                    </Link>
                  </TextAnimation>
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default FooterInfo;
