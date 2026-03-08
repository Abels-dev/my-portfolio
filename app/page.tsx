
import path from "node:path";
import { readFile } from "node:fs/promises";
import { PortfolioClient } from "@/components/portfolio-client";
import type { PortfolioData } from "@/lib/portfolio";

async function getPortfolioData(): Promise<PortfolioData> {
  const filePath = path.join(process.cwd(), "public", "portfolio.json");
  const content = await readFile(filePath, "utf-8");
  return JSON.parse(content) as PortfolioData;
}

export default async function Home() {
  const data = await getPortfolioData();

  return <PortfolioClient data={data} />;
}
