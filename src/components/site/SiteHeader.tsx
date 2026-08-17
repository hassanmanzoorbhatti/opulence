import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import logoAsset from "@/assets/opulence-logo.svg";
import { SERVICES } from "@/lib/services";

const NAV = [
  { label: "Home", to: "/" as const },
  { label: "Fleet", to: "/fleet" as const },
  { label: "Areas", to: "/areas" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];
const EMAIL = "info@opulencetransport.co.uk";
const PHONE = "07522 354260";

export function SiteHeader({ variant = "translucent" }: { variant?: "translucent" | "solid" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const solid = variant === "solid" || scrolled || open;

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", solid ? "bg-white/90 shadow-[0_1px_0_rgba(0,0,0,.06)] backdrop-blur-xl" : "bg-white/70 backdrop-blur-md")}>
        <div className="mx-auto flex h-[72px] max-w-[1300px] items-center justify-between px-[15px] md:h-[82px] md:px-8">
          <Link to="/" aria-label="Opulence Transport home" className="flex items-center">
            <img src={logoAsset} alt="Opulence Transport" className="h-[46px] w-auto object-contain md:h-[50px]" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <Link to="/services" className="nav-link inline-flex items-center gap-1">Services <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", servicesOpen && "rotate-180")} /></Link>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .18 }} className="absolute left-1/2 top-full w-[310px] -translate-x-1/2 pt-4">
                    <div className="rounded-[18px] border border-black/[.07] bg-white p-2 shadow-[0_24px_80px_rgba(0,0,0,.12)]">
                      {SERVICES.map((s) => { const Icon=s.icon; return <Link key={s.slug} to="/services/$slug" params={{slug:s.slug}} className="flex items-center gap-3 rounded-[12px] px-3 py-3 text-[13px] text-black/70 transition hover:bg-[#f7f7f7] hover:text-black"><span className="grid h-9 w-9 place-items-center rounded-[10px] bg-gold/12 text-gold"><Icon className="h-4 w-4"/></span>{s.title}</Link> })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {NAV.map((item) => <Link key={item.to} to={item.to} className="nav-link" activeProps={{className:"nav-link text-gold"}}>{item.label}</Link>)}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a href={`tel:${PHONE.replace(/\s/g,"")}`} className="hidden items-center gap-2 text-[12px] text-black/60 transition hover:text-black xl:flex"><Phone className="h-3.5 w-3.5"/>{PHONE}</a>
            <Link to="/book" className="premium-button">Book a chauffeur</Link>
          </div>

          <button type="button" onClick={() => setOpen(v=>!v)} className="grid h-10 w-10 place-items-center rounded-[10px] border border-black/10 bg-white text-black lg:hidden" aria-label={open ? "Close menu":"Open menu"}>{open?<X className="h-5 w-5"/>:<Menu className="h-5 w-5"/>}</button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="fixed inset-0 z-40 bg-white pt-[92px] lg:hidden">
            <div className="flex h-full flex-col px-[15px] pb-7">
              <nav className="grid gap-1">
                <Link to="/services" onClick={()=>setOpen(false)} className="mobile-nav-link">Services</Link>
                {NAV.map(item=><Link key={item.to} to={item.to} onClick={()=>setOpen(false)} className="mobile-nav-link">{item.label}</Link>)}
              </nav>
              <div className="mt-auto rounded-[18px] bg-[#f7f7f7] p-5">
                <p className="text-[12px] text-black/50">Need help before you book?</p>
                <a href={`tel:${PHONE.replace(/\s/g,"")}`} className="mt-3 flex items-center gap-2 text-[15px] font-medium"><Phone className="h-4 w-4 text-gold"/>{PHONE}</a>
                <a href={`mailto:${EMAIL}`} className="mt-2 flex items-center gap-2 text-[14px] text-black/65"><Mail className="h-4 w-4 text-gold"/>{EMAIL}</a>
                <Link to="/book" onClick={()=>setOpen(false)} className="premium-button mt-5 w-full justify-center">Start booking</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
