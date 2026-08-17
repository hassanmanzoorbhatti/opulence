import { Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBand({ heading="Your journey, made effortless.", subheading="Tell us where you need to be. We’ll handle the timing, vehicle and details so you can simply travel well." }:{heading?:string;subheading?:string}) {
  return <section className="bg-[#f7f7f7] py-16 md:py-24"><div className="mx-auto max-w-[1300px] px-[15px] md:px-8"><Reveal><div className="overflow-hidden rounded-[26px] border border-black/[.06] bg-white px-6 py-12 text-center shadow-[0_22px_70px_rgba(0,0,0,.06)] md:px-12 md:py-16"><div className="eyebrow">Ready when you are</div><h2 className="mx-auto mt-4 max-w-3xl text-[30px] leading-[1.06] tracking-[-.04em] md:text-[42px]">{heading}</h2><p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-black/55 md:text-[16px]">{subheading}</p><div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"><Link to="/book" className="premium-button">Start your booking <ArrowRight className="h-4 w-4"/></Link><a href="tel:07522354260" className="secondary-button"><Phone className="h-4 w-4"/> Speak to us</a></div></div></Reveal></div></section>
}
