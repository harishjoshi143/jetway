import React, { FC } from "react";
import TextAnimation from "./animations/TextAnimation";
import Container from "./common/Container";
import VideoShowReel from "./VideoShowReel";

type Props = {
  data: homePage;
};
const Showreel: FC<Props> = ({ data }) => {
  return (
    <Container>
      <div className="pt-[5em]">
        {data?.heroVideo && <VideoShowReel videoUrl={data?.heroVideo} />}
        <TextAnimation>
          <div className="pt-[1.5em] pb-[5em] max-w-[64em] mb-[1em]">
            <p className="tracking-[-0.03em] font-avant-garde text-[3em] font-medium leading-[1]">
              {data?.heroText?.split("\n").map((line, index) => (
                <React.Fragment key={index}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          </div>
        </TextAnimation>
      </div>
    </Container>
  );
};

export default Showreel;
