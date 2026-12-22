// Cta.tsx
import CustomButton from "@/app/components/common/CustomButton"; 

import {ctatype} from '../common/TabCard/TabCards';

interface CtaProps {
  items: ctatype;
  classcta?: string;
  classdesc?:string;
  classtitle?:string;
  buttonClass?: string; // optional extra classes for the button, e.g. "!w-fit"
  hideUrl?: boolean; // optional, same-page href ("#…"): a button instead of a link, so no address shows on hover (see CustomButton)
}

export default function Cta({ items, classcta,classdesc,classtitle, buttonClass, hideUrl }: CtaProps) {
  return (
    <div className={`${items.background} rounded-2xl p-4 md:p-6 ${classcta}`}>
      <div className="flex flex-col xl:flex-row gap-5 items-start xl:items-center justify-between">
        <div> 
          {items.title && <h3 className={`${classtitle} text-24 font-medium 3xl:!leading-[1.5] tracking-[-3%] text-primary lg:whitespace-pre-line mb-3 `}>{items.title}</h3>}
          {items.description && <p className={`  ${classdesc} text-paragraph text-18`}>{items.description}</p>}
        </div>
        <CustomButton
          text={items.button}
          icon="/assets/images/icons/fullarrow.svg"
          bgButton="bg-primary !px-2 md:!px-8"
          dark={true}
          href={items.href}
          className={buttonClass}
          hideUrl={hideUrl}
        />
      </div>
    </div>
  );
}