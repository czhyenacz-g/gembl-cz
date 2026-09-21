import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { classicSkin } from "../lib/casino-skins/classic.ts";

// Zdrojová kontrola (stejný vzor jako casino-menu.test.ts) — legacy
// (mobilní/tabletová) varianta /casino se musí držet stejné scény i menu
// jako desktopová stage, jen bez overlayů.
const read = (p: string) => readFileSync(fileURLToPath(new URL(p, import.meta.url)), "utf8");
const leftSidebar = read("../app/(site)/casino/LeftSidebar.tsx");
const legacyLayout = read("../app/(site)/casino/LegacyCasinoLayout.tsx");
const rightPanels = read("../app/(site)/casino/RightSidebarPanels.tsx");
const casinoPage = read("../app/(site)/casino/page.tsx");

describe("mobilní (legacy) /casino = stejná scéna jako desktopová stage", () => {
  test("vykresluje STEJNÝ artwork ze skinu jako stage, ne provizorní placeholder", () => {
    assert.match(legacyLayout, /import \{ getActiveSkin \} from "\.\.\/\.\.\/\.\.\/lib\/casino-skins\/index\.ts";/);
    assert.match(legacyLayout, /const skin = getActiveSkin\(\);/);
    assert.match(legacyLayout, /src=\{skin\.background\.src\}/);
    assert.match(legacyLayout, /alt=\{skin\.background\.alt\}/);
    assert.match(legacyLayout, /aspectRatio: `\$\{skin\.designWidth\} \/ \$\{skin\.designHeight\}`/);
  });

  test("h1 je jen pro SEO/accessibility (text je vytištěný v artworku, nezdvojuje se)", () => {
    assert.match(legacyLayout, /<h1 className="sr-only">Automaty — Těsně vedle\.<\/h1>/);
    assert.doesNotMatch(legacyLayout, /gembl-poster-heading text-4xl/);
  });

  test("nikde v legacy větvi už nejsou artwork placeholdery", () => {
    for (const [name, src] of [
      ["LegacyCasinoLayout", legacyLayout],
      ["LeftSidebar", leftSidebar],
      ["RightSidebarPanels", rightPanels],
    ] as const) {
      assert.doesNotMatch(src, /ArtworkPlaceholder/, `${name} už nemá používat ArtworkPlaceholder`);
    }
  });

  test("funkčnost zůstala: menu, účet, promo sloty, statistiky, férové podmínky", () => {
    assert.match(legacyLayout, /<LeftSidebar \/>/);
    assert.match(legacyLayout, /<AccountPanel \/>/);
    assert.match(legacyLayout, /<RightSidebarPanels \/>/);
    assert.match(legacyLayout, /<PromotionSlot placement="homepage_top" pathname=\{pathname\} \/>/);
    assert.match(legacyLayout, /<PromotionSlot placement="homepage_middle" pathname=\{pathname\} \/>/);
    assert.match(legacyLayout, /<GlobalStatsLine \/>/);
    assert.match(legacyLayout, /Naše férové podmínky/);
    assert.match(legacyLayout, /Jak to u nás funguje/);
    assert.match(legacyLayout, /href="\/automaty"/);
  });

  test("příjezdové modaly (welcome prize + credit gate) zůstávají v legacy větvi", () => {
    assert.match(casinoPage, /stage=\{/);
    assert.match(casinoPage, /legacy=\{/);
    assert.match(casinoPage, /<WelcomePrizeOnArrival \/>/);
    assert.match(casinoPage, /<CreditGateOnArrival \/>/);
  });

  test("stále platí, že legacy a stage se nemountují obě zároveň (StageViewSwitch)", () => {
    assert.match(casinoPage, /<StageViewSwitch/);
    assert.match(casinoPage, /stage=\{\s*<ClassicCasinoStage/);
  });
});

describe("mobilní menu = stejné položky jako desktopová stage (žádná Ruleta)", () => {
  test("položky se berou ze skinu, ne z druhého zadrátovaného seznamu", () => {
    assert.match(leftSidebar, /import \{ getActiveSkin \} from "\.\.\/\.\.\/\.\.\/lib\/casino-skins\/index\.ts";/);
    assert.match(leftSidebar, /const MENU_ITEMS = getActiveSkin\(\)\.layout\.menu\.items;/);
    assert.doesNotMatch(leftSidebar, /label: "/);
  });

  test("skin menu neobsahuje Ruletu a všechny položky mají reálnou route", () => {
    const labels = classicSkin.layout.menu.items.map((item) => item.label);
    assert.ok(!labels.includes("Ruleta"), "Ruleta už v menu být nemá (ani v mobilní variantě)");
    for (const item of classicSkin.layout.menu.items) {
      assert.ok(item.href && item.href.startsWith("/"), `${item.label} musí mít reálný href`);
    }
  });

  test("sidebar z položek vykresluje odkazy (a aktivní je Automaty, protože layout žije jen na /casino)", () => {
    assert.match(leftSidebar, /<Link\s+key=\{item\.label\}\s+href=\{item\.href\}/);
    assert.match(leftSidebar, /item\.href === "\/automaty" \? "gembl-nav-item--active" : ""/);
  });
});
