"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import { useImperativeHandle, useRef, type Ref } from "react";
import { NAV_ITEMS } from "./navbar";

export type SlideHandle = {
  enter: () => void;
  exit: () => void;
  hasExitAnimation?: boolean;
};

type Section1Props = {
  ref?: Ref<SlideHandle>;
};

const Section1 = ({ ref }: Section1Props) => {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const t1 = gsap.timeline();
      t1.set(".cont", {
        visibility: "visible",
      })
        .from(".control", {
          y: 30,
          opacity: 0,
          duration: 1,
        })
        .addLabel("start2")
        .from(
          ".text",
          {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: {
              each: 0.3,
            },
          },
          "-=0.5",
        )
        .from(
          ".links",
          {
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: {
              each: 0.3,
            },
          },
          "start2-=0.2",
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
    <div className="flex flex-col md:py-32 md:px-64 px-4" ref={container}>
      <div className="md:grid grid-cols-2 flex flex-col md:gap-x-16 gap-y-16 w-full md:items-center items-start justify-center invisible cont">
        <div className="flex flex-col md:gap-y-4 gap-y-2 md:items-end items-start">
          <p className="font-ibm-mono text-black/50 tracking-tighter control">
            01 / INTRODUCTION
          </p>
          <div className="flex flex-col md:text-end md:gap-y-8 gap-y-2">
            <div className="leading-none md:text-[56px] text-5xl">
              <h1 className="font-space-grotesk font-semibold text">
                Hi, I'm <span className="text-brand">Lusil.</span>
              </h1>
              <h1 className="font-space-grotesk font-semibold leading-none text">
                A Software Engineer.
              </h1>
            </div>
            <p className="text">
              I partner with cultural institutions, type foundries, and product
              teams to craft calm, grid-driven digital experiences with
              intentional motion.
            </p>
          </div>
          {/* <div className="flex border-t w-fit items-center px-8 justify-center list">
            <ul className="grid grid-cols-3 gap-x-8 mt-4 place-items-center text-center">
              <li>
                <p className="font-ibm-mono text-black/50 text-sm">BASE</p>
                <p>Leyte, Philippines</p>
              </li>
              <li>
                <p className="font-ibm-mono text-black/50 text-sm">PRACTICE</p>
                <p>3 Years</p>
              </li>
              <li>
                <p className="font-ibm-mono text-black/50 text-sm">STATUS</p>
                <p>Open</p>
              </li>
            </ul>
          </div> */}
          {/* <div className="flex flex-row gap-x-4 button">
            <Button className="px-8 py-4 drop-shadow-lg border bg-brand hover:bg-brand/75 border-gray-500/25">
              Start presentation
            </Button>
            <Button className="px-8 py-4 drop-shadow-lg bg-white border border-gray-500/25 text-black/75 hover:text-white">
              Direct contact
            </Button>
          </div> */}
        </div>
        <div className="flex flex-col">
          <ul className="flex flex-col font-ibm-mono text-8xl">
            {NAV_ITEMS.map((item) => {
              return (
                <li key={item.code} className="links cursor-pointer">
                  <button
                    type="button"
                    className="group relative flex font-ibm-mono md:text-8xl text-5xl hover:text-brand cursor-pointer"
                    onClick={() => {
                      console.log("hello");
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="absolute -bottom-2 w-full left-0 h-1 origin-left transition transform duration-300 scale-x-0 group-hover:scale-x-100 bg-brand" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Section1;
