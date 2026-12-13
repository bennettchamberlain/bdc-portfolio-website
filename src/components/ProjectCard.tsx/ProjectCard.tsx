"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import StatusDot from "../BlinkingDot.tsx/BlinkingDot";

type ProjectStatus = "live" | "building" | "discontinued";

type ProjectCardProps = {
  image: string;
  title: string;
  description: string;
  status?: ProjectStatus;
  slug: string;
  projectBg?: string;
};

const statusColorMap: Record<ProjectStatus, "green" | "yellow" | "red"> = {
  live: "green",
  building: "yellow",
  discontinued: "red",
};

const ProjectCard = ({
  image,
  title,
  description,
  status = "live",
  slug,
}: ProjectCardProps) => {
  const color = statusColorMap[status];

  return (
    <Link href={`/projects/${slug}`} className="block h-full">
      <div className="bdc-frame flex h-full flex-col bg-white">
        <div className="relative h-52 w-full overflow-hidden border-b-8 border-black bg-white">
          <Image
            src={image}
            alt={title}
            fill
            className={
              image.endsWith(".svg")
                ? "object-contain p-8"
                : image.includes("tickets-thumb")
                  ? "object-contain bg-black"
                  : image.includes("studiotimes-logo")
                    ? "object-contain bg-white p-6"
                    : "object-cover"
            }
          />
        </div>

        <div className="flex flex-1 flex-col p-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-display mb-2 text-base tracking-tight md:text-xl">
              {title}
            </h3>
            <div className="font-body flex items-center gap-2 text-sm">
              <StatusDot color={color} />
              {status}
            </div>
          </div>

          <p className="font-body mb-4 flex-1 px-1 text-sm text-neutral-600 md:text-base">
            {description}
          </p>

          <div className="mt-auto px-1">
            <div className="font-body text-sm text-black underline">
              Read more →
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
