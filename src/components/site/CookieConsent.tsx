import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

const STORAGE_KEY = "opulence.cookie-consent";
type Choice = "all" | "essential";
interface StoredConsent { choice: Choice; at: string; }
declare global { interface Window { __opulenceConsent?: Choice; __opulenceOpenCookieSettings?: () => void; } }

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let raw: string | null = null;
    try { raw = window.localStorage.getItem(STORAGE_KEY); } catch { /* storage disabled */ }
    if (raw) {
      try { window.__opulenceConsent = (JSON.parse(raw) as StoredConsent).choice; }
      catch { raw = null; }
    }
    if (!raw) {
      const t = window.setTimeout(() => setVisible(true), 400);
      return () => window.clearTimeout(t);
    }
    window.__opulenceOpenCookieSettings = () => setVisible(true);
    return () => { delete window.__opulenceOpenCookieSettings; };
  }, []);
  const save = (choice: Choice) => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: new Date().toISOString() } satisfies StoredConsent)); } catch { /* ignore */ }
    window.__opulenceConsent = choice;
    setVisible(false);
  };
  if (!visible) return null;
  return <div role="dialog" aria-live="polite" aria-label="Cookie preferences" className="fixed inset-x-[15px] bottom-4 z-[60] mx-auto max-w-[430px] rounded-[18px] border border-black/[.08] bg-white p-5 text-black shadow-[0_24px_80px_rgba(0,0,0,.14)] sm:inset-x-auto sm:left-5 sm:right-auto md:bottom-6 md:left-6">
    <button onClick={() => save("essential")} aria-label="Dismiss and accept essential cookies only" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-[8px] text-black/40 transition hover:bg-[#f7f7f7] hover:text-black"><X className="h-4 w-4"/></button>
    <div className="eyebrow">Cookies</div>
    <p className="mt-3 pr-5 text-[13px] leading-6 text-black/58">Essential cookies keep the site working. With permission, analytics help us make the experience better. Read our <Link to="/cookies" className="font-semibold text-black underline decoration-gold underline-offset-4">Cookie Policy</Link>.</p>
    <div className="mt-5 flex flex-col gap-2 sm:flex-row"><button onClick={() => save("all")} className="premium-button flex-1 justify-center">Accept all</button><button onClick={() => save("essential")} className="secondary-button flex-1 justify-center">Essentials only</button></div>
  </div>;
}
