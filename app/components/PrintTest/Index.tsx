 
import { checklistData } from "./data";
import ChecklistSection, { type ChecklistData } from "./sections/ChecklistSection";
 
const Index = () => {
  return (
    <>
 
<ChecklistSection data={checklistData as ChecklistData} variant="subtitleBorder" />
    </>
  );
};

export default Index;
