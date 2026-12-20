import Image from "next/image";
import Link from "next/link";
import { footerData } from "@/public/data/data";
import { Mail,Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white mt-8">

      <div className="sm:mx-4 xl:mx-7.5">
        {/* Main footer */}
      <div className="container pt-8 pb-[52px] md:pb-4 lg:py-[42px]">
        <div className="grid grid-cols-1 2xl:grid-cols-[1fr_775px] 3xl:grid-cols-[1fr_855px] gap-6 lg:gap-8  ">

          {/* Left — logo, address, contact, social */}
          <div className="flex flex-col md:flex-row 2xl:flex-col md:justify-between   lg:gap-10.5  ">
            <div className="flex flex-col md:gap-8 ">
            <Link href="/" className="w-fit">
              <Image
                src={footerData.logo}
                alt="GS.IT"
                width={120}
                height={48}
                className="w-[106px] lg:w-[199px]   object-contain"
              />
            </Link>

            <div className="flex flex-col pt-8 pb-6 md:pt-0 md:pb-0">
              {footerData.address.map((line, i) => (
                <p key={i} className="text-paragraph text-18 lg:!text-[17px] lg:!leading-[1.765]">{line}</p>
              ))}
            </div>
            </div>

          <div className="flex flex-col md:gap-8 lg:gap-[22.59px] md:items-end  2xl:items-start ">

            {/* Social */}
            <div className="flex items-center gap-[11.29px]  ">
              {footerData.social.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[39.53px] h-[39.53px] border border-[#E0E0E0] rounded-[2px] flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all duration-200"
                >
                  <Image src={s.icon} alt={s.alt} width={18} height={18} className={`${s.h} w-fit object-contain`} />
                </a>
              ))}
            </div>
            {/* wraps on the smallest phones. The divider hangs off the phone link, centred in the gap;
                when the phone wraps to its own line the divider falls left of the row and overflow-hidden clips it */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 overflow-hidden md:mt-0 lg:gap-x-12">
              <a
                href={`mailto:${footerData.contact.email}`}
                className="flex items-center gap-2 lg:gap-4 "
              >
                <div className="py-[5.5px]">
               <Mail strokeWidth={1}/>
                </div>

                <span className="text-paragraph text-18 !leading-[1.945] hover:text-primary transition-colors duration-200 font-[500]">{footerData.contact.email}</span>
              </a>
              <a
                href={`tel:${footerData.contact.phone.replace(/\s/g, "")}`}
                className="relative flex items-center gap-2 lg:gap-4 before:absolute before:inset-y-0 before:-left-2 before:w-px before:bg-paragraph lg:before:-left-6"
              >
                <div className="py-[5.5px]">
               
               <Phone strokeWidth={1}/>
                </div>

                 <span className="text-paragraph text-18 !leading-[1.945] hover:text-primary transition-colors duration-200 font-[500]">{footerData.contact.phone}</span>
              </a>
            </div>
           
          </div>
          </div>
          {/* end Left */}

          {/* Right — nav columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 2xl:grid-cols-[auto_auto_209px]  gap-8 md:gap-16 lg:gap-0">
            {footerData.navColumns.map((col, i) => (
              <div key={i} className="flex flex-col gap-2">
                <p className="text-black text-27-medium  tracking-[-3%]">{col.title}</p>
                <ul className="flex flex-col ">
                  {col.links.map((link, j) => (
                    <li key={j} className="md:my-[2px]">
                      <Link
                        href={link.href}
                        className="text-paragraph text-[16px] leading-[1.875] md:leading-[1.6255] lg:leading-[1.625] xl:leading-[1.445] md:text-18 hover:text-primary transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* end Right */}

        </div>
      </div>
      {/* end Main footer */}

      {/* Group companies */}
      <div className="container" >
        <div className=" !p-4 lg:!p-6 border border-[#d3d3d3] rounded-2xl">
          <div className="flex flex-col lg:grid   lg:grid-cols-[auto_550px] xl:grid-cols-[auto_740px] 2xl:grid-cols-[auto_840px] items-start lg:items-center gap-4.5 md:gap-6  lg:gap-4  xl:gap-8 md:justify-between">
           <div className="flex gap-4 lg:gap-8 items-center">
            <Image
                    src={'/assets/images/group.svg'}
                    alt={'Global Surf Group'}
                    width={91}
                    height={32}
                    className="h-4 lg:h-6 2xl:h-8 w-auto object-contain  transition-opacity duration-200"
                  />  
                  <p className="text-paragraph text-18 tracking-[-3%] md:text-[20px] lg:text-27 lg:my-[4.5px]">
              Our Group Companies</p>
           </div>
           <div className="flex gap-8 items-center justify-between w-full">
            <div className="hidden lg:block border-l border-[#D3D3D3] w-[1px] h-[35px]"> </div>
             <div className="flex w-full lg:w-fit items-center justify-between lg:gap-[30px] xl:gap-[100px] 2xl:gap-[134px] flex-wrap">
             <div > 
                  <Image
                    src={'/assets/images/gs-it.svg'}
                    alt={'GS IT'}
                    width={62}
                    height={19}
                    className="h-3 sm:h-4 lg:h-[19px] w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div><div > 
                  <Image
                    src={'/assets/images/gs-digital.svg'}
                    alt={'GS Digital'}
                    width={110}
                    height={24}
                    className="h-3 sm:h-4 lg:h-6 w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div>
                 <div>
                  <Image
                    src={'/assets/images/gs-security.svg'}
                    alt={'GS IT Security'}
                    width={160}
                    height={22}
                    className="h-3 sm:h-4 lg:h-[22.5px] w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div>
                 <div>
                  <Image
                    src={'/assets/images/gs-av.svg'}
                    alt={'GS AV'}
                    width={70}
                    height={19}
                    className="h-3 sm:h-4 lg:h-[19px] w-auto object-contain  transition-opacity duration-200"
                  /> 
                  </div>
              </div>
           </div>
          </div>
        </div>
      </div>
      {/* end Group companies */}

      {/* Bottom bar */}
      <div >
        <div className="container py-4 md:py-[10.5px] lg:py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-0 lg:gap-3">
            <div className="flex items-center gap-[18.5px] flex-wrap">
              {footerData.legal.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="text-paragraph text-[12px] md:text-[14px] leading-[2.167] md:leading-[1.858] lg:leading-[1.79] hover:text-primary transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="text-paragraph text-[12px] md:text-[14px] leading-[2.167] lg:leading-[2.358]">{footerData.copyright}</p>
          </div>
        </div>
      </div>
      {/* end Bottom bar */}
      </div>

    </footer>
  );
}