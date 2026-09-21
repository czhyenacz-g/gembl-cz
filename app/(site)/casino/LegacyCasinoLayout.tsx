import Image from "next/image";
import Link from "next/link";
import { getActiveSkin } from "../../../lib/casino-skins/index.ts";
import GlobalStatsLine from "../../components/GlobalStatsLine";
import PromotionSlot from "../../components/promotions/PromotionSlot";
import AccountPanel from "./AccountPanel";
import LeftSidebar from "./LeftSidebar";
import RightSidebarPanels from "./RightSidebarPanels";

const FAIR_TERMS = [
  { label: "RTP", value: "0 %" },
  { label: "Maximální výhra", value: "0 G" },
  { label: "Pravděpodobnost prohry", value: "100 %" },
  { label: "Malé písmo", value: "Žádné" },
  { label: "Falešné naděje", value: "Žádné" },
] as const;

const HERO_BULLETS = ["Hraj s virtuálními kredity", "Výhra není možná", "Vždycky skoro"] as const;

const HOW_IT_WORKS = [
  { title: "Dostaneš kredity", subtitle: "100 G hned, až 800 G za přihlášení" },
  { title: "Hraj automaty", subtitle: "a sleduj, jak mizí" },
  { title: "Vždycky skoro", subtitle: "výhra je vždycky těsně vedle" },
] as const;

// Mobilní/tabletová varianta /casino — používá se pod skin.minStageWidth
// (viz StageViewSwitch) a pro no-JS. Ukazuje STEJNOU scénu jako desktopová
// stage (poster z classicSkin), jen bez overlayů: ty jsou měřené na plnou
// šířku stage a v mobilním měřítku by byly nečitelné. Obsah pod scénou
// (účet, promo, statistiky, férové podmínky) zůstává, jen už nikde nejsou
// provizorní "artwork placeholder" boxy — scéna je skutečný artwork.
export default function LegacyCasinoLayout({ pathname }: { pathname: string }) {
  const skin = getActiveSkin();

  return (
    <div className="gembl-page-grid">
      <LeftSidebar />

      <div className="gembl-sidebar">
        <AccountPanel />
      </div>

      <main className="gembl-content-panel min-w-0">
        {/* Nadpis i podtitulek jsou vytištěné v artworku (stejně jako na
            desktopové stage) — h1 zůstává jen pro SEO/accessibility, ať se
            text nezdvojuje. */}
        <h1 className="sr-only">Automaty — Těsně vedle.</h1>

        {/* Stejný poster jako desktopová stage. Statický první snímek stačí
            (crossfade slideshow má smysl jen na plné stage). */}
        <div
          className="relative mx-auto w-full"
          style={{ aspectRatio: `${skin.designWidth} / ${skin.designHeight}` }}
        >
          <Image
            src={skin.background.src}
            alt={skin.background.alt}
            width={skin.designWidth}
            height={skin.designHeight}
            priority
            className="absolute inset-0 h-full w-full object-contain"
          />
        </div>

        {/* Hero copy + CTA na skutečnou hru (na /casino se nehraje). */}
        <div className="gembl-panel mt-8">
          <div className="gembl-panel-body flex flex-col">
            <p className="gembl-poster-heading text-2xl text-gembl-ink sm:text-3xl">
              Zatoč si a uvidíš,
              <br />
              <span className="text-gembl-red">co tě čeká.</span>
            </p>

            <ul className="mt-5 flex flex-col gap-2">
              {HERO_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gembl-ink">
                  <span className="gembl-icon-glyph" aria-hidden="true">
                    •
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <Link href="/automaty" className="gembl-cta mt-6 self-start">
              Roztočit automat
            </Link>

            <div className="mt-4">
              <GlobalStatsLine />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <PromotionSlot placement="homepage_top" pathname={pathname} />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section>
            <h2 className="gembl-section-heading text-xl text-gembl-ink">Naše férové podmínky</h2>
            <div className="gembl-block mt-4">
              {FAIR_TERMS.map((term) => (
                <div key={term.label} className="gembl-table-row">
                  <span className="text-gembl-muted">{term.label}</span>
                  <span className="font-mono font-semibold text-gembl-ink">{term.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="gembl-section-heading text-xl text-gembl-ink">Jak to u nás funguje</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {HOW_IT_WORKS.map((step) => (
                <div key={step.title}>
                  <p className="font-serif text-sm font-bold uppercase text-gembl-ink">{step.title}</p>
                  <p className="mt-1 text-xs text-gembl-muted">{step.subtitle}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-12">
          <PromotionSlot placement="homepage_middle" pathname={pathname} />
        </div>
      </main>

      <RightSidebarPanels />
    </div>
  );
}
