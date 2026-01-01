import { Hero } from "@/components/sections/Hero";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { OurVission } from "@/components/sections/OurVision";
import { OurMission } from "@/components/sections/OurMission";
import { OurValue } from "@/components/sections/OurValue";
import { OurServices } from "@/components/sections/OurServices";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { OurDifference } from "@/components/sections/OurDifference";
{/*import { OurClients } from "@/components/sections/OurClients";*
import { Latest } from "@/components/sections/Latest";*/}
import { GetInTouch } from "@/components/sections/GetInTouch";
export default function HomePage() {
  return (
    <div className="flex relative flex-col gap-15 ">
      <Hero />
      <WhoWeAre />
      <OurVission />  
      <OurMission />
      <OurValue />
      <OurServices /> 
      <TrustedBy />
      <OurDifference /> 
      {/*<OurClients />
      <Latest /> */}
      <GetInTouch />
      
    </div>
  );
}