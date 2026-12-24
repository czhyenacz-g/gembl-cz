import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { McpPage, type McpUi } from "../../../components/mcp/McpPage.tsx";
import { mcpConfig } from "../../../lib/mcp/config.ts";
import { isPublic } from "../../../lib/mcp/core.ts";
import { mcpStrings } from "../../../lib/mcp/strings.ts";
import { mcpTools } from "../../../lib/mcp/tools.ts";

const t = mcpStrings[mcpConfig.lang];
const title = t.title(mcpConfig.name);
const description = t.metaDescription(mcpConfig.name);

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/mcp" },
  openGraph: { type: "website", title, description, url: "/mcp" },
};

const ui: McpUi = {
  wrap: "mx-auto max-w-2xl px-4 py-12 leading-relaxed text-gembl-ink",
  h1: "gembl-masthead text-3xl font-black sm:text-4xl",
  lead: "mt-5 text-lg text-gembl-ink",
  h2: "mt-12 font-serif text-2xl font-bold",
  h3: "font-serif text-lg font-bold",
  text: "text-gembl-ink",
  muted: "text-gembl-muted",
  card: "border-2 border-gembl-ink p-4",
  code: "border border-gembl-ink bg-white/60 p-3 font-mono text-gembl-ink",
  button: "inline-flex min-h-11 items-center justify-center border-2 border-gembl-ink px-4 text-sm font-bold uppercase hover:bg-gembl-paper-dark disabled:opacity-60",
  link: "underline underline-offset-2 hover:text-gembl-red",
  input: "min-h-11 border-2 border-gembl-ink bg-white/60 px-3 text-gembl-ink",
};

export default function Page() {
  if (!isPublic(mcpConfig, mcpTools)) notFound();
  return <McpPage config={mcpConfig} tools={mcpTools} ui={ui} />;
}
