"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import { Suspense, useImperativeHandle, useRef, type Ref } from "react";
import { SOCIAL_LINKS } from "./floating-sidebar";
import { NAV_ITEMS } from "./navbar";
import CurrentYear from "./get-year";

export type SlideHandle = {
  enter: () => void;
  exit: () => void;
  hasExitAnimation?: boolean;
};

type Section1Props = {
  ref?: Ref<SlideHandle>;
  onSelectSlide?: (index: number) => void;
};

const Section1 = ({ ref, onSelectSlide }: Section1Props) => {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const t1 = gsap.timeline();
      t1.set(".cont", {
        visibility: "visible",
      })
        .from(".control", {
          y: 20,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        })
        .addLabel("start2")
        .from(
          ".text",
          {
            y: 20,
            opacity: 0,
            duration: 1,
            stagger: {
              each: 0.3,
            },
            ease: "power2.out",
          },
          "-=0.5",
        )
        .from(
          ".links",
          {
            y: 20,
            opacity: 0,
            duration: 1,
            stagger: {
              each: 0.3,
            },
            ease: "power2.out",
          },
          "start2-=0.2",
        )
        .from(
          ".icons",
          {
            y: 20,
            opacity: 0,
            duration: 1,
            stagger: {
              each: 0.3,
            },
            ease: "power2.out",
          },
          "-=0.2",
        );

      timelineRef.current = t1;
    },
    { scope: container },
  );

  useImperativeHandle(ref, () => ({
    hasExitAnimation: true,
    enter: () => {
      const tl = timelineRef.current;
      if (!tl) return;
      tl.timeScale(1).play();
    },
    exit: () => {
      const tl = timelineRef.current;
      if (!tl || tl.progress() === 0) return;
      tl.timeScale(4).reverse();
    },
  }));

  return (
    <div
      className="flex flex-col w-full max-w-7xl mx-auto px-6 pt-24 pb-12 md:py-24"
      ref={container}
    >
      <div className="flex flex-col gap-y-8 invisible cont">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-x-12 lg:gap-x-16 w-full md:items-center items-start">
          <div className="flex flex-col gap-y-4 md:items-end items-start md:border-r md:border-black/10 md:pr-12 lg:pr-16">
            <p className="font-ibm-mono text-xs sm:text-sm text-black/50 tracking-tighter control">
              <span className="text-3xl sm:text-4xl md:text-5xl text-brand">
                01
              </span>{" "}
              / INTRODUCTION
            </p>
            <div className="flex flex-col md:text-end gap-y-4 md:gap-y-6">
              <div className="leading-[1.08] text-4xl sm:text-5xl lg:text-[56px]">
                <h1 className="font-space-grotesk font-semibold text">
                  Hi, I&apos;m <span className="text-brand">Jacob.</span>
                </h1>
                <h1 className="font-space-grotesk font-semibold leading-[1.08] text">
                  A Programmer.
                </h1>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-black/75 text">
                I&apos;m a Computer Science graduate exploring the world of
                software development, with a focus on building applications and
                working on the backend.
              </p>
            </div>
          </div>
          <div className="flex flex-col border-t border-black/10 pt-8 md:border-t-0 md:pt-0">
            <ul className="flex flex-col gap-y-2 md:gap-y-3 font-ibm-mono">
              {NAV_ITEMS.map(item => {
                return (
                  <li key={item.code} className="links cursor-pointer">
                    <button
                      type="button"
                      className="group relative flex font-ibm-mono text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl leading-none hover:text-brand transition-colors duration-200 cursor-pointer"
                      onClick={() => onSelectSlide?.(item.index)}
                    >
                      <span>{item.label}</span>
                      <span className="absolute -bottom-1 md:-bottom-2 w-full left-0 h-0.5 md:h-1 origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100 bg-brand" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-y-2 items-start md:items-center justify-center border-t border-black/10 pt-8 md:border-t-0 md:pt-0">
          <div className="flex flex-row gap-x-1 md:gap-x-4 items-center justify-center icons">
            {SOCIAL_LINKS.map((item, i) => {
              const Icon = item.icon;
              const isExternal = item.href.startsWith("http");

              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group relative flex h-9 w-9 items-center justify-center rounded-full text-black/60 transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                  <span className="pointer-events-none hidden md:block absolute bottom-full mb-1 whitespace-nowrap rounded-md border border-black/10 bg-white px-2.5 py-1 font-ibm-mono text-xs text-black opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
          <div className="flex text-sm text-black/50 font-ibm-mono icons mx-2 md:mx-0">
            <p>
              ©{" "}
              <Suspense fallback={<span>---</span>}>
                <CurrentYear />
              </Suspense>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section1;
