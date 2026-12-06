"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import { useImperativeHandle, useRef, type Ref } from "react";
import { Button } from "../ui/button";

export type SlideHandle = {
  enter: () => Promise<void>;
  exit: () => Promise<void>;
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
      t1.from(".control", {
        y: 30,
        opacity: 0,
        duration: 1,
      })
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
          ".list",
          {
            y: 30,
            opacity: 0,
            duration: 1,
          },
          "-=0.5",
        )
        .from(
          ".button",
          {
            y: 30,
            opacity: 0,
            duration: 1,
          },
          "-=0.5",
        );

      timelineRef.current = t1;
    },
    { scope: container },
  );

  useImperativeHandle(ref, () => ({
    enter: () =>
      new Promise<void>((resolve) => {
        const tl = timelineRef.current;
        if (!tl || tl.progress() === 1) {
          resolve();
          return;
        }
        tl.eventCallback("onComplete", () => resolve());
        tl.timeScale(1).play();
      }),
    exit: () =>
      new Promise<void>((resolve) => {
        const tl = timelineRef.current;
        if (!tl || tl.progress() === 0) {
          resolve();
          return;
        }
        tl.eventCallback("onReverseComplete", () => resolve());
        tl.timeScale(1.6).reverse();
      }),
  }));

  return (
    <div
      className="flex flex-col py-32 px-16 bg-surface-container/50"
      ref={container}
    >
      <div className="flex flex-col gap-x-16 w-full items-center justify-center">
        <div className="flex flex-col gap-y-8 items-center justify-center">
          <p className="font-ibm-mono text-black/50 tracking-tighter control">
            01 / INTERACTIVE BRAND & MOTION DIRECTOR
          </p>
          <div className="flex flex-col xl:w-[720px] items-center justify-center text-center gap-y-8">
            <h1 className="font-space-grotesk text-[64px] font-semibold leading-none text">
              Editorial web systems & typographic identities.
            </h1>
            <p className="text">
              I partner with cultural institutions, type foundries, and product
              teams to craft calm, grid-driven digital experiences with
              intentional motion.
            </p>
          </div>
          <div className="flex border-t w-fit items-center px-8 justify-center list">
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
          </div>
          <div className="flex flex-row gap-x-8 button">
            <Button className="px-8 py-4 drop-shadow-lg border border-black/25">
              Start presentation
            </Button>
            <Button className="px-8 py-4 drop-shadow-lg bg-white border border-black/25 text-black/75">
              Direct contact
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section1;
