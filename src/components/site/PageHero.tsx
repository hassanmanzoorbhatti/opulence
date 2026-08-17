import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, heading, subheading, image, children }: { eyebrow?:string; heading:ReactNode; subheading?:ReactNode; image?:string; variant?:"ink"|"paper"; minHeight?:string; children?:ReactNode }) {
  return (
    <section className="bg-white pb-10 pt-[92px] md:pb-16 md:pt-[112px]">
      <div className="mx-auto grid max-w-[1300px] items-center gap-9 px-[15px] md:px-8 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
        <Reveal className="py-5 lg:py-16">
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1 className="mt-4 max-w-[690px] text-[33px] leading-[1.04] tracking-[-.045em] text-black md:text-[45px]">{heading}</h1>
          {subheading && <p className="mt-5 max-w-[590px] text-[15px] leading-7 text-black/60 md:text-[16px]">{subheading}</p>}
          <div className="mt-7 flex flex-wrap gap-3">{children ?? <Link to="/book" className="premium-button">Book your journey <ArrowRight className="h-4 w-4"/></Link>}</div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-black/[.07] pt-5 text-[12px] text-black/45"><span>Clear pricing</span><span>Professional chauffeurs</span><span>Manchester & Liverpool</span></div>
        </Reveal>
        {image && <Reveal delay={90}><div className="relative overflow-hidden rounded-[24px] bg-[#f3f3f3] shadow-[0_30px_80px_rgba(0,0,0,.08)]"><img src={image} alt="" className="aspect-[16/11] h-full w-full object-cover"/><div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[.05]"/></div></Reveal>}
      </div>
    </section>
  );
}
