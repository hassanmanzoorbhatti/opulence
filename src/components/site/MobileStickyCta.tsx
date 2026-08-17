import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileStickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className={cn("fixed inset-x-0 bottom-0 z-40 grid grid-cols-[.8fr_1.2fr] gap-2 border-t border-black/[.06] bg-white/94 p-3 shadow-[0_-12px_40px_rgba(0,0,0,.06)] backdrop-blur-xl transition-transform duration-300 md:hidden", show ? "translate-y-0" : "translate-y-full")}>
    <a href="mailto:info@opulencetransport.co.uk" className="secondary-button justify-center"><Mail className="h-4 w-4"/> Email</a>
    <Link to="/book" className="premium-button justify-center">Book a chauffeur</Link>
  </div>;
}
