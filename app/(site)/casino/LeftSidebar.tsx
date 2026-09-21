import Link from "next/link";
import { getActiveSkin } from "../../../lib/casino-skins/index.ts";

// Levé menu mobilní/tabletové (legacy) varianty /casino. Položky bere ze
// STEJNÉHO zdroje jako desktopová stage (`classicSkin.layout.menu.items`),
// takže se obě verze nemůžou rozejít. Dřív tu byl vlastní zadrátovaný
// seznam, ve kterém po zrušení Rulety zůstala Ruleta (jako "Brzy") a odkazy
// na stránky, které už dávno existují (/skorapky, /losy, /zebricky, /profil).
const MENU_ITEMS = getActiveSkin().layout.menu.items;

export default function LeftSidebar() {
  return (
    <div className="gembl-sidebar">
      <h2 className="gembl-section-heading text-sm text-gembl-ink">Menu</h2>

      <nav className="mt-4 border border-gembl-ink" aria-label="Sekce kasina">
        {MENU_ITEMS.map((item) =>
          item.href ? (
            <Link
              key={item.label}
              href={item.href}
              // Aktivní je napevno "Automaty": tenhle layout se renderuje jen
              // na /casino, což je koncepčně vstupní hala Automatů (stejná
              // logika jako isActiveHref ve stage/MenuOverlay.tsx).
              className={`gembl-nav-item ${item.href === "/automaty" ? "gembl-nav-item--active" : ""}`}
            >
              <span className="gembl-icon-glyph" aria-hidden="true">
                {item.label.charAt(0)}
              </span>
              {item.label}
            </Link>
          ) : (
            <span key={item.label} className="gembl-nav-item gembl-nav-item--disabled" aria-disabled="true">
              <span className="gembl-icon-glyph" aria-hidden="true">
                {item.label.charAt(0)}
              </span>
              {item.label}
              <span className="gembl-tag ml-auto text-[0.6rem]">Brzy</span>
            </span>
          )
        )}
      </nav>

      <div className="gembl-panel mt-8">
        <p className="gembl-panel-title text-center">Vítej v kasinu, kde vždycky prohraješ.</p>
        <div className="gembl-panel-body">
          <Link href="/jak-to-funguje" className="gembl-cta gembl-cta--secondary w-full">
            Více info
          </Link>
        </div>
      </div>
    </div>
  );
}
