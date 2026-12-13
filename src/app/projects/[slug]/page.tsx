import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CircleArrowRight } from "lucide-react";
import { getProject, getProjects } from "@/lib/projects";
import StatusDot from "@/components/BlinkingDot.tsx/BlinkingDot";
import WritingBody from "@/components/WritingBody";
import { GitHubIcon } from "@/app/icons/Githubicon";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  
  // Convert relative image URLs to absolute for OpenGraph
  const imageUrl = project?.image
    ? project.image.startsWith("http")
      ? project.image
      : `https://bennettchamberlain.com${project.image}`
    : undefined;
  
  return {
    title: project
      ? `${project.title} — Bennett Chamberlain`
      : "Project — Bennett Chamberlain",
    description: project?.description ?? "",
    openGraph: {
      title: project?.title ?? "Project",
      description: project?.description ?? "",
      images: imageUrl ? [{ url: imageUrl }] : [],
    },
  };
}

const statusColorMap: Record<
  "live" | "building" | "discontinued",
  "green" | "yellow" | "red"
> = {
  live: "green",
  building: "yellow",
  discontinued: "red",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const color = statusColorMap[project.status];

  return (
    <main className="min-h-screen bg-white text-black">
      <header className="border-b-8 border-black px-[5%] py-5">
        <Link href="/" className="font-display text-2xl tracking-tight">
          BENNETT
        </Link>
      </header>
      <article className="px-[5%] py-12">
        <Link href="/#projects" className="font-body text-sm underline">
          Projects
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <StatusDot color={color} />
          <p className="font-body text-sm text-neutral-500 capitalize">
            {project.status}
          </p>
        </div>

        <h1 className="font-display mt-3 max-w-3xl text-3xl tracking-tight md:text-5xl">
          {project.title}
        </h1>
        <p className="font-body mt-4 max-w-2xl text-lg text-neutral-600">
          {project.description}
        </p>

        {project.image && (
          <div className="bdc-frame relative mt-8 h-80 w-full max-w-3xl overflow-hidden bg-white md:h-96">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={`${
                project.image.endsWith(".svg")
                  ? "object-contain p-8"
                  : project.image.includes("studiotimes-logo")
                    ? "object-contain bg-white p-6"
                    : "object-cover"
              }`}
            />
          </div>
        )}

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body inline-flex items-center gap-2 border-8 border-black bg-white px-4 py-2 text-sm transition-colors hover:bg-black hover:text-white"
              >
                {link.label.toLowerCase() === "github" ? (
                  <GitHubIcon width={16} height={16} />
                ) : (
                  <CircleArrowRight size={16} />
                )}
                {link.label}
              </a>
            ))}
          </div>
        )}

        <div className="mt-10 max-w-3xl">
          <WritingBody body={project.body} />
        </div>
      </article>
    </main>
  );
}
