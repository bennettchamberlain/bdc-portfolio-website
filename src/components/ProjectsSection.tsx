import React from "react";
import { projects } from "@/helpers/constants";
import ProjectCard from "./ProjectCard.tsx/ProjectCard";
import RingButton from "./RingButton";
import Link from "next/link";

const ProjectsSection = () => {
  return (
    <div>
      <div className="grid grid-cols-1 gap-8 px-[3%] py-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            image={project.image}
            title={project.name}
            description={project.description}
            status={project.status}
            slug={project.slug}
            projectBg={project.projectBg || ""}
          />
        ))}
      </div>
      <div className="flex justify-center px-[4%] pb-6">
        <Link href="/projects">
          <RingButton text="View All Projects" size="lg" className="uppercase" />
        </Link>
      </div>
    </div>
  );
}

export default ProjectsSection