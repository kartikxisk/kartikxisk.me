"use client";
import { useRef } from "react";
import Image, { getImageProps } from "next/image";
import { CityCanvas } from "@/components/city/city-canvas";
import { useBrief } from "./brief-context";
import { BriefLine } from "./brief-line";

const CityStill = () => {
  const shared = { alt: "", sizes: "100vw", priority: true };
  const wide = getImageProps({ ...shared, src: "/city/night-wide.webp", width: 1920, height: 1200 }).props;
  const { srcSet, ...tall } = getImageProps({ ...shared, src: "/city/night-tall.webp", width: 860, height: 2426 }).props;
  return (
    <picture>
      <source media="(min-width: 64rem)" srcSet={wide.srcSet} sizes="100vw" />
      <source srcSet={srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...tall} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
};

/** The closest thing already built, pinned to its lit building. */
const Match = () => {
  const { project } = useBrief();
  const { image } = project;
  return (
    <a
      key={project.id}
      href={`#${project.id}`}
      className="rise group block overflow-hidden rounded-2xl lg:h-72 border border-chalk/10 bg-night-2 p-2 shadow-[0_24px_64px_rgb(0_0_0/0.5)] transition-colors duration-150 hover:border-chalk/25"
    >
      <span className="flex flex-wrap items-baseline gap-x-3 px-3 pb-3 pt-2">
        <span className="text-lg font-medium">{project.name}</span>
        <span className="text-chalk-2">{project.line}</span>
      </span>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 64rem) 560px, 90vw"
          className="aspect-[2.1] w-full rounded-lg object-cover object-top lg:aspect-[2.4]"
        />
      ) : (
        <span className="block rounded-lg bg-night-3 p-5 lg:pb-24">
          <span className="block text-chalk">{project.story}</span>
          <span className="mt-3 block text-sm text-chalk-2">Built at work, so I describe it instead of showing it</span>
        </span>
      )}
    </a>
  );
};

export const Hero = () => {
  const { project } = useBrief();
  const pinRef = useRef<HTMLSpanElement>(null);

  return (
    <section aria-labelledby="who" className="relative isolate overflow-hidden bg-night lg:h-[min(100svh,1040px)] lg:min-h-[760px]">
      <div aria-hidden className="absolute inset-0 -z-10">
        <CityStill />
        <CityCanvas view={project.view} anchorRef={pinRef} />
        <div className="city-shade absolute inset-0" />
      </div>

      <div className="wrap relative flex h-full flex-col pt-32 lg:block lg:pt-[clamp(144px,21svh,216px)]">
        <h1 id="who" className="font-sans text-lg font-normal leading-7 text-chalk-2">
          Kartik Kumar, freelance web developer in Delhi
        </h1>
        <BriefLine className="sentence relative z-20 mt-5" />
        <p className="mt-6 max-w-[27rem] text-lg leading-7 text-chalk-2">
          Change the words. The city lights up the closest thing I have already built, and your brief is ready to send.
        </p>
        <div className="mt-8 flex gap-3">
          <a href="#brief" className="flex h-12 items-center rounded-lg bg-chalk px-5 font-medium text-ink transition-colors duration-150 hover:bg-white">
            Send this brief
          </a>
          <a
            href="#work"
            className="flex h-12 items-center rounded-lg border border-chalk/10 bg-night-3 px-5 font-medium transition-colors duration-150 hover:bg-[#28333a]"
          >
            See all work
          </a>
        </div>

        {/* From the lit building down to its card */}
        <div className="relative mt-44 lg:absolute lg:bottom-0 lg:right-16 lg:mt-0 lg:w-[min(560px,38vw)]">
          <span aria-hidden className="absolute bottom-full left-[12%] flex h-32 w-4 flex-col items-center lg:left-[30%] lg:h-[clamp(160px,30svh,300px)]">
            <span ref={pinRef} className="size-3 shrink-0 rounded-[3px] bg-lamp ring-[3px] ring-night" />
            <span className="w-0.5 grow bg-lamp" />
          </span>
          <div aria-live="polite" className="mb-10 lg:-mb-12">
            <Match />
          </div>
        </div>

        <p className="order-last pb-6 text-sm leading-5 text-chalk-3 lg:absolute lg:bottom-0 lg:left-16">
          Central Delhi from Delhiverse, my own 3D map. Real buildings, drawn lights
          <br />
          Map data © OpenStreetMap contributors, Google, Microsoft, Overture
        </p>
      </div>
    </section>
  );
};
