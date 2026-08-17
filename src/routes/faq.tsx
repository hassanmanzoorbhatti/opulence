import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { Reveal } from "@/components/site/Reveal";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { FAQ_GROUPS } from "@/lib/faq";
import hero from "@/assets/hero-faq.jpg";
export const Route=createFileRoute('/faq')({head:()=>({meta:[{title:'Chauffeur Service FAQ — Opulence Transport'},{name:'description',content:'Answers about booking, pricing, airport transfers, fleet, chauffeurs and cancellations with Opulence Transport.'}]}),component:FaqPage});
function FaqPage(){return <div className="bg-white"><SiteHeader/><PageHero eyebrow="Questions, answered" heading="Everything you may want to know before the car arrives." subheading="Clear answers about booking, airports, pricing, vehicles and changes — so you can book with confidence." image={hero}><Link to="/book" className="premium-button">Start booking <ArrowRight className="h-4 w-4"/></Link></PageHero><main><section className="soft-section section-pad"><div className="mx-auto max-w-[1000px] px-[15px] md:px-8">{FAQ_GROUPS.map((g,i)=><Reveal key={g.title} delay={i*35} className={i?'mt-10':''}><div className="rounded-[20px] border border-black/[.06] bg-white p-5 md:p-8"><div className="eyebrow">{String(i+1).padStart(2,'0')}</div><h2 className="mt-2 text-[27px] md:text-[32px]">{g.title}</h2><div className="mt-5"><FaqAccordion items={g.items}/></div></div></Reveal>)}</div></section><CtaBand heading="Still unsure? Tell us the journey and we’ll help from there."/></main><SiteFooter/></div>}
