import { readFile } from "node:fs/promises";
import { join } from "node:path";
import PortfolioClient from "./portfolio-client";

export default async function HomePage() {
  const source = await readFile(join(process.cwd(), "index.html"), "utf8");
  const body = source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];

  if (!body) {
    throw new Error("Could not find the portfolio body in index.html");
  }

  return <PortfolioClient markup={body} />;
}
