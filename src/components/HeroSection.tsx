"use client";
import React from "react";
import { Calendar } from "lucide-react";
import Image from "next/image";
import RingButton from "./RingButton";
import OpenToWorkNote from "./OpenToWorkNote";
import ButtonBox from "./ButtonBox";
import { taskbarData } from "@/components/Taskbar/constants";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { site } from "@/data/site";
import { storageImage } from "@/lib/firebase";

function HeroLinks() {
  return (
    <div className="flex items-center justify-end gap-2">
      {taskbarData.map((item) => (
        <Tooltip key={item.name}>
          <TooltipTrigger asChild>
            <span className="inline-flex">
              <ButtonBox
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={item.name}
                className="size-11 border-4 border-black [&_svg]:size-5"
              >
                {item.icon}
              </ButtonBox>
            </span>
          </TooltipTrigger>
          <TooltipContent
            side="bottom"
            sideOffset={6}
            arrowClassName="fill-black"
            className="rounded-none bg-black px-2 py-1 font-body text-[11px] font-bold tracking-wide text-white shadow-none"
          >
            {item.name}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

const HeroSection = () => {
  return (
    <div className="bg-white pt-24 md:px-[2%] md:pt-28">
      <div className="flex justify-end px-4 pt-3 sm:px-6 md:ml-4 md:px-0 md:pt-4">
        <HeroLinks />
      </div>
      <div className="px-4 pt-2 sm:px-6 sm:pt-4 md:ml-4 md:px-0 md:pt-6">
        <div className="mb-10 flex flex-col items-start justify-center pt-6 text-black sm:mt-10 md:mb-16 md:pt-0">
          <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 w-full lg:max-w-3xl lg:flex-1">
              <h1 className="font-display text-4xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl xl:text-[110px]">
                Hi I&apos;m {site.shortName}
              </h1>
              <p className="font-display mt-2 text-4xl leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl xl:text-[110px]">
                {site.tagline}
              </p>
              <p className="font-body mt-5 max-w-xl text-base text-neutral-600 sm:text-lg md:text-xl">
                {site.roles.join(" · ")}.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-6">
                <a
                  href={site.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RingButton text="Book a Meeting" icon={Calendar} />
                </a>
                <OpenToWorkNote />
              </div>
            </div>

            <div className="bdc-frame relative ml-auto h-80 w-full max-w-sm shrink-0 overflow-hidden sm:h-96 sm:w-96 lg:h-[500px] lg:w-[clamp(24rem,34vw,40rem)] lg:max-w-none xl:h-[560px]">
              <Image
                src={storageImage("/images/headshot.jpg")}
                alt={site.name}
                fill
                priority
                className="object-cover object-[center_30%]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
