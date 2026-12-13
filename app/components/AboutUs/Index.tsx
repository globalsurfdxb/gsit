 

 import AboutIntro from "./sections/AboutIntro"; 
    import OurTeam from "./sections/OurTeam"; 
    import GroupCompanies from "./sections/GroupCompanies";  
    import ClientsSection from "./sections/ClientsSection";
    import Cta from "./../home/Sections/Cta";
import { WhatDrivesUs, VisionMission, OurValues } from "./sections/AboutSections";
import { drivesData,clientsData, visionData, valuesData,aboutIntroData,companiesData ,teamData,ctaData} from "./data";
const Index = () => {
  return (
    <>

    <AboutIntro data={aboutIntroData} variant={"subtitle"}/>
    <div className="rounded-2xl">
        <WhatDrivesUs data={drivesData} />
        <VisionMission data={visionData} />
        <OurValues data={valuesData} /> 
    </div> 

    <OurTeam data={teamData} /> 
    <GroupCompanies data={companiesData} />  
    <ClientsSection data={clientsData} />
      <Cta data={ctaData} />
      
  </>
  );
};

export default Index;
