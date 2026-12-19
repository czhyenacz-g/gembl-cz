import { DOMAIN_FOR_SALE, DOMAIN_SALE_CONTACT, SITE_DOMAIN } from "../config/site";

// Tenký pruh nad vším (i nad artwork stage, kde je header/footer schovaný,
// viz SiteChrome.tsx) — jediné místo, které je vidět na každé stránce.
export default function DomainForSaleBanner() {
  if (!DOMAIN_FOR_SALE) return null;

  const subject = encodeURIComponent(`Nabídka na doménu ${SITE_DOMAIN}`);

  return (
    <aside
      aria-label="Doména na prodej"
      className="border-b-2 border-gembl-ink bg-gembl-red px-4 py-2 text-center text-xs text-gembl-paper sm:text-sm"
    >
      <strong className="font-serif font-black uppercase tracking-wide">{SITE_DOMAIN} je na prodej.</strong>{" "}
      <span>Banka tu vyhrála všechno, co šlo — je čas, aby ruletou točil někdo jiný.</span>{" "}
      <a
        href={`mailto:${DOMAIN_SALE_CONTACT}?subject=${subject}`}
        className="whitespace-nowrap font-bold underline underline-offset-2 hover:no-underline"
      >
        Vsaďte nabídku →
      </a>
    </aside>
  );
}
