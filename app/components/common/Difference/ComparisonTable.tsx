"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

export interface ComparisonRow {
  scenario: string;
  without: string;
  with: string;
}

interface ComparisonTableProps {
  data: ComparisonRow[];
    gridclass?:string;
  // Opt-in: on screens up to 430px, show the "with" (GS IT) column right after the scenario column, before "without". Off keeps the old order.
  withFirstOnMobile?: boolean;
  // Opt-in: width classes of the fixed scenario column on phones (default "w-[102px] sm:w-[200px]")
  scenarioColClass?: string;
  // Opt-in: the "Scenario" column label renders as a <p> instead of an <h3> (desktop and mobile). Off keeps the <h3>.
  scenarioAsText?: boolean;
  headers: {
    scenario: string;
    without: string;
    with: string;
  };
}

export default function ComparisonTable({
  data,
  headers,
  gridclass,
  withFirstOnMobile = false,
  scenarioColClass = "w-[102px] sm:w-[200px]",
  scenarioAsText = false,
}: ComparisonTableProps) {
  const ScenarioTag = scenarioAsText ? "p" : "h3";
  // Refs to every `.rowheight` element, grouped by row index across all
  // three desktop columns (scenario / without / with).
  const rowRefs = useRef<HTMLDivElement[][]>(data.map(() => []));

  // Refs to the 3 desktop header <h3> elements — equalized the same way,
  // as their own separate "row 0".
  const headerRefs = useRef<HTMLElement[]>([]);

  const setRowRef = (rowIndex: number) => (el: HTMLDivElement | null) => {
    if (!el) return;
    if (!rowRefs.current[rowIndex]) rowRefs.current[rowIndex] = [];
    if (!rowRefs.current[rowIndex].includes(el)) {
      rowRefs.current[rowIndex].push(el);
    }
  };

  const setHeaderRef = (el: HTMLElement | null) => {
    if (!el) return;
    if (!headerRefs.current.includes(el)) {
      headerRefs.current.push(el);
    }
  };

  const equalizeGroup = (cells: HTMLElement[]) => {
    if (!cells || cells.length === 0) return;

    // Reset first, so we measure natural (un-equalized) height,
    // not a previously-applied min-height from an earlier run.
    cells.forEach((cell) => {
      cell.style.minHeight = "0px";
    });

    const maxHeight = Math.max(
      ...cells.map((cell) => cell.getBoundingClientRect().height)
    );

    cells.forEach((cell) => {
      cell.style.minHeight = `${maxHeight}px`;
    });
  };

  const equalizeAll = () => {
    // Drop cells from slides that were rebuilt (withFirst swap) and are no longer on the page
    headerRefs.current = headerRefs.current.filter((el) => el.isConnected);
    rowRefs.current = rowRefs.current.map((cells) => (cells ?? []).filter((el) => el.isConnected));
    // Headers — a single group of 3, equalized to whichever wraps tallest.
    // min-height (not padding-bottom) is what absorbs the extra space from
    // a wrapped 2nd line, so a wrapped header doesn't ALSO keep its full
    // fixed bottom padding on top of the extra line height.
    equalizeGroup(headerRefs.current);

    // Data rows — one group per row index, same as before.
    rowRefs.current.forEach((cells) => equalizeGroup(cells));
  };

  // withFirstOnMobile: true up to 430px. Starts true so small phones get it at first paint; wider screens switch back after mount.
  const [withFirst, setWithFirst] = useState(withFirstOnMobile);
  useEffect(() => {
    if (!withFirstOnMobile) return;
    const mq = window.matchMedia("(max-width: 430px)");
    const update = () => setWithFirst(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [withFirstOnMobile]);

  useLayoutEffect(() => {
    equalizeAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, headers, withFirst]);

  useEffect(() => {
    const handleResize = () => equalizeAll();
    window.addEventListener("resize", handleResize);

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(equalizeAll);
    }

    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Phones: each time the table comes into view, the columns slide a little to the left and back, showing that
  // another column sits to the right. Runs again after the table leaves the screen and comes back; skipped when
  // the user has already swiped to the other column or prefers reduced motion.
  const swiperRef = useRef<SwiperType | null>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = mobileRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return; // also called when it scrolls out: only nudge on the way in
        const swiper = swiperRef.current;
        if (!swiper || swiper.destroyed || swiper.isEnd || swiper.activeIndex !== 0) return;
        const nudge = Math.min(80, Math.abs(swiper.maxTranslate()));
        timers.push(setTimeout(() => !swiper.destroyed && swiper.translateTo(-nudge, 500), 300));
        timers.push(setTimeout(() => !swiper.destroyed && swiper.activeIndex === 0 && swiper.translateTo(0, 500), 1100));
      },
      { threshold: 0.6 }, // fires when 60% comes into view, and again after it drops below and comes back
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [withFirst]);

  // Phone slides: "without" and "with" columns (swiped beside the fixed scenario column)
  const withoutSlide = (
    <SwiperSlide key="without" style={{ width: 175, flexShrink: 0 }}>
      <div className="relative   rounded-2xl bg-[#F7FBFF] bg1">
        <h3     ref={setHeaderRef} className=" text-[16px] lg:text-27    leading-[1.75] lg:leading-[1.2967] tracking-[-3%]    text-[#909090]  md:font-medium   md:mb-6  px-2 md:px-5 pt-5 pb-5 md:pb-0">
          {headers.without}
        </h3>
        <hr className="mx-2   border-[#D3D3D3]" />
        <div className="divide-y divide-[#D3D3D3]">
          {data.map((row, i) => (
            <div key={i} className="p-2 md:p-4 rowheight" ref={setRowRef(i)}>
              <p className="text-18 text-[#ABAFB4]">
                {row.without}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SwiperSlide>
  );
  const withSlide = (
    <SwiperSlide key="with" style={{ width: 197, flexShrink: 0 }}>
      <div className="relative rounded-2xl bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] bg-2">
        <h3     ref={setHeaderRef} className=" text-[16px] lg:text-27  leading-[1.75] lg:leading-[1.2967] tracking-[-3%]    text-white  md:font-medium  md:mb-6 ps-2 md:px-5 pt-5 pb-5 md:pb-0">
          {headers.with}
        </h3>{" "}
        <hr className="mx-2   border-[#D3D3D3]" />
        <div className="divide-y divide-[#d3d3d3]">
          {data.map((row, i) => (
            <div key={i} className="p-2 md:p-4  rowheight" ref={setRowRef(i)}>
              <p className="text-18 text-white   ">{row.with}</p>
            </div>
          ))}
        </div>
      </div>
    </SwiperSlide>
  );

  return (
    <div className="relative rounded-3xl bg-[#F3F6FB] p-2 md:p-6 mt-6 md:mt-52 overflow-auto">
      {/* ── Mobile: fixed Scenario column + Swiper for Without/With ── */}
      <div ref={mobileRef} className="flex md:hidden gap-x-2">
        <div className={`shrink-0 ${scenarioColClass}`}>
          <ScenarioTag     ref={setHeaderRef} className=" text-[16px] lg:text-27  leading-[1.75] lg:leading-[1.2967] tracking-[-3%]    text-paragraph  md:font-medium md:mb-6 ps-2 pt-5 pb-5 md:px-4 md:py-6">
            {headers.scenario}
          </ScenarioTag>
          <hr className="mx-2   border-[#D3D3D3]" />
          <div className="divide-y divide-[#D3D3D3]">
            {data.map((row, i) => (
              <div key={i} className="p-2 md:p-4  rowheight" ref={setRowRef(i)}>
                <p className="text-18 text-paragraph wrap-break-word">{row.scenario}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="flex-1 min-w-0"
          style={{ clipPath: "inset(0 -100vw 0 0)" }}
        >
          <Swiper
            key={withFirst ? "with-first" : "without-first"}
            slidesPerView={"auto"}
            spaceBetween={8}
            threshold={5}
            touchRatio={1}
            simulateTouch={true}
            allowTouchMove={true}
            className="!overflow-visible"
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            {withFirst ? [withSlide, withoutSlide] : [withoutSlide, withSlide]}
          </Swiper>
        </div>
      </div>

      {/* ── Desktop: original fixed 3-column grid, headers + rows equalized via JS ── */}
      <div className={`hidden md:grid ${gridclass || "grid-cols-3 gap-x-4 3xl:gap-x-7.5"}`}>
        <div>
          <ScenarioTag
            ref={setHeaderRef}
            className="text-[16px] lg:text-27 leading-[1.75] lg:leading-[1.2967] tracking-[-3%] text-paragraph md:font-medium px-4 py-6 flex items-start border-b border-[#D3D3D3]"
          >
            {headers.scenario}
          </ScenarioTag>
          <div className="divide-y divide-[#D3D3D3]">
            {data.map((row, i) => (
              <div
                key={i}
                ref={setRowRef(i)}
                className="py-2 md:py-[29px] px-2 md:px-4 rowheight flex items-center"
              >
                <p className="text-18 text-paragraph">{row.scenario}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative   rounded-2xl bg-[#F7FBFF] bg-1">
          <h3
            ref={setHeaderRef}
            className="text-[16px] lg:text-27 leading-[1.75] lg:leading-[1.2967] tracking-[-3%] text-[#909090] md:font-medium px-4 py-6 flex items-start border-b border-[#D3D3D3]"
          >
            {headers.without}
          </h3>
          <div className="divide-y divide-[#D3D3D3]">
            {data.map((row, i) => (
              <div
                key={i}
                ref={setRowRef(i)}
                className="p-2 md:p-4 xl:py-6 rowheight flex items-center"
              >
                <p className="text-18 text-[#ABAFB4]">{row.without}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative   rounded-2xl bg-2 bg-[linear-gradient(135deg,#1A2E6E_0%,#1A3FA0_100%)] shadow-[0_20px_40px_-12px_rgba(26,46,110,0.35)]">
          <h3
            ref={setHeaderRef}
            className="text-[16px] lg:text-27 leading-[1.75] lg:leading-[1.2967] tracking-[-3%] md:font-medium text-white px-4 py-6 flex items-start border-b border-[#D3D3D3]"
          >
            {headers.with}
          </h3>
          <div className="divide-y divide-[#D3D3D3]">
            {data.map((row, i) => (
              <div
                key={i}
                ref={setRowRef(i)}
                className="p-2 md:p-4 xl:py-6  rowheight flex items-center"
              >
                <p className="text-18 text-white  ">{row.with}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}