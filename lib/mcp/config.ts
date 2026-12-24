import type { McpConfig } from "./core.ts";

// Jediný zdroj pravdy pro MCP server, /mcp, /llms.txt, /mcp.json a server.json.
// Po změně spusťte `node scripts/mcp-server-json.ts` a zvyšte `version`.
export const mcpConfig: McpConfig = {
  id: "gembl",
  visibility: "public",
  registryName: "com.darbujan/gembl",
  name: "GEMBL.cz",
  url: "https://gembl.cz",
  lang: "cs",
  country: "CZ",
  description: "Satirické kasino s virtuálními kredity, ve kterém se nedá vyhrát. Nejde o skutečný hazard.",
  descriptionEn: "Information and links for GEMBL.cz, a satirical browser casino with virtual credits where winning is impossible. It is not real gambling.",
  shortEn: "Information and links for GEMBL.cz, a satirical Czech casino game that cannot be won.",
  problem: "Reklamy na online kasina slibují výhry. Tahle hra otevřeně ukazuje, jak to vypadá, když je návratnost nula procent.",
  lead: "Asistent vysvětlí, co je GEMBL.cz za hru, proč se v ní nedá vyhrát a kde najdete pravidla.",
  audience: ["dospělí, kteří mají rádi satiru"],
  topics: ["satira", "hazard", "hra v prohlížeči"],
  capabilities: ["informace o hře a odkazy"],
  categories: ["Entertainment"],
  keywords: ["satire", "parody casino", "browser game", "Czech"],
  links: [
    { title: "Jak to funguje", description: "Pravidla, kredity a proč je výhra nemožná.", url: "/jak-to-funguje", category: "o hře" },
    { title: "Automaty", description: "Výherní automat bez výher.", url: "/automaty", category: "hra" },
    { title: "Losy", description: "Stírací losy bez výher.", url: "/losy", category: "hra" },
    { title: "Skořápky", description: "Skořápky bez výher.", url: "/skorapky", category: "hra" },
  ],
  examples: ["Dá se na GEMBL.cz něco vyhrát?", "Je GEMBL.cz skutečné kasino?"],
  examplesEn: ["Can you win anything on GEMBL.cz?", "Is GEMBL.cz a real casino?"],
  dataNote: "Kredity G nemají peněžní hodnotu a nejdou vybrat ani směnit. Server neumí hrát, dobíjet ani číst účty hráčů.",
  dataNoteEn: "G credits have no monetary value and cannot be withdrawn or exchanged. The server cannot play, top up or read player accounts.",
  termsUrl: "/jak-to-funguje",
  version: "1.0.1",
};
