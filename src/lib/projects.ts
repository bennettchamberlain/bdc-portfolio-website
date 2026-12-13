import fs from "fs";
import path from "path";

export type ProjectContent = {
  slug: string;
  title: string;
  description: string;
  status: "live" | "discontinued" | "building";
  image: string;
  links: Array<{ label: string; href: string }>;
  body: string;
};

const dir = path.join(process.cwd(), "src/content/projects");

function parse(slug: string, raw: string): ProjectContent {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta: Record<string, string> = {};
  const front = match?.[1] ?? "";
  for (const line of front.split("\n")) {
    const cut = line.indexOf(":");
    if (cut === -1) continue;
    const key = line.slice(0, cut).trim();
    const value = line.slice(cut + 1).trim();
    meta[key] = value;
  }

  const links: Array<{ label: string; href: string }> = [];
  if (meta.links) {
    try {
      const parsed = JSON.parse(meta.links);
      if (Array.isArray(parsed)) {
        links.push(...parsed);
      }
    } catch (e) {
      console.error(`Failed to parse links for ${slug}:`, e);
    }
  }

  return {
    slug,
    title: meta.title ?? slug,
    description: meta.description ?? "",
    status: (meta.status ?? "live") as "live" | "discontinued" | "building",
    image: meta.image ?? "",
    links,
    body: (match?.[2] ?? raw).trim(),
  };
}

export function getProjects(): ProjectContent[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) =>
      parse(
        file.replace(/\.md$/, ""),
        fs.readFileSync(path.join(dir, file), "utf8")
      )
    )
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getProject(slug: string): ProjectContent | undefined {
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return undefined;
  return parse(slug, fs.readFileSync(file, "utf8"));
}
