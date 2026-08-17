import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Opulence Transport" },
      { name: "description", content: "How Opulence Transport uses cookies and similar technologies on our website, and how you can manage your preferences." },
      { property: "og:title", content: "Cookie Policy — Opulence Transport" },
      { property: "og:description", content: "The cookies our site uses and how to control them." },
      { property: "og:url", content: "/cookies" },
      { property: "og:image", content: "/og-cover.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-cover.jpg" },
    ],
    links: [{ rel: "canonical", href: "/cookies" }],
  }),
  component: CookiesPage,
});

function openCookieSettings() {
  try {
    window.localStorage.removeItem("opulence.cookie-consent");
  } catch {
    // ignore
  }
  if (window.__opulenceOpenCookieSettings) {
    window.__opulenceOpenCookieSettings();
  } else {
    window.location.reload();
  }
}

function CookiesPage() {
  return (
    <LegalLayout title="Cookie Policy" updated="July 2026">
      <p>
        This Cookie Policy explains how Opulence Transport uses cookies and similar technologies on
        our website. It should be read alongside our Privacy Policy.
      </p>

      <h2>1. What are cookies?</h2>
      <p>
        Cookies are small text files that a website places on your device when you visit. They allow
        the site to remember your actions and preferences (such as sign-in, language, or in-progress
        bookings) over time, and to understand how visitors use the site.
      </p>

      <h2>2. Categories we use</h2>
      <ul>
        <li>
          <strong>Strictly necessary.</strong> Required for the site to function — for example,
          keeping the multi-step booking form working as you move between steps. These cannot be
          switched off.
        </li>
        <li>
          <strong>Analytics.</strong> Help us understand which pages are visited and how the site
          is used, in aggregate. These are only set with your consent.
        </li>
        <li>
          <strong>Third-party.</strong> When we embed services such as Google Maps for address
          lookup or route preview, those providers may set their own cookies.
        </li>
      </ul>

      <h2>3. Managing your preferences</h2>
      <p>
        When you first visit the site, a banner asks whether you'd like to accept analytics cookies
        or use essentials only. Your choice is remembered on this device. You can change it at any
        time using the button below, or by clearing cookies in your browser.
      </p>
      <p>
        <button
          type="button"
          onClick={openCookieSettings}
          className="inline-flex items-center rounded-full border border-ink px-4 py-2 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
        >
          Change cookie preferences
        </button>
      </p>
      <p>
        You can also control cookies in your browser settings. Blocking strictly necessary cookies
        will stop parts of the site (particularly the booking form) from working.
      </p>

      <h2>4. Changes to this policy</h2>
      <p>
        We may update this Cookie Policy from time to time. The "last updated" date at the top of
        this page shows the most recent revision.
      </p>

      <h2>5. Contact</h2>
      <p>
        Questions about cookies or your privacy? Email{" "}
        <a href="mailto:privacy@opulencetransport.co.uk" className="text-gold underline">privacy@opulencetransport.co.uk</a>.
      </p>
    </LegalLayout>
  );
}
