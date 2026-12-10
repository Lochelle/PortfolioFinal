import { gsap, useGSAP } from "@/lib/gsap";
import { Ref, useImperativeHandle, useRef } from "react";
export type SlideHandle = {
  enter: () => void;
  exit: () => void;
  hasExitAnimation?: boolean;
};

type Section3Props = {
  ref?: Ref<SlideHandle>;
};

const Section3 = ({ ref }: Section3Props) => {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const t1 = gsap.timeline({ paused: true });
      t1.set(".cont", {
        visibility: "visible",
      })
        .from(".control", {
          y: 20,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        })
        .addLabel("start3")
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
      className="flex flex-col w-full max-w-6xl mx-auto px-6 sm:px-10 md:px-16 lg:px-24 pt-24 pb-12 md:py-24"
      ref={container}
    >
      <div className="flex flex-col gap-y-10 w-full md:items-center items-start justify-center invisible cont">
        <div className="flex flex-col gap-y-5 md:gap-y-6 md:items-center items-start w-full">
          <p className="font-ibm-mono text-xs sm:text-sm text-black/50 tracking-tighter control">
            <span className="text-3xl sm:text-4xl md:text-5xl text-brand">
              03
            </span>{" "}
            / WORKS
          </p>
          <div className="flex flex-col md:text-center gap-y-4 md:gap-y-6 w-full max-w-[720px]">
            <div className="leading-[1.08] text-4xl sm:text-5xl lg:text-[56px]">
              <h1 className="font-space-grotesk font-semibold leading-[1.08] text">
                Things I&apos;ve <span className="text-brand">Worked</span> On
              </h1>
            </div>
            <div className="flex flex-col gap-y-3 sm:gap-y-4 text-sm sm:text-base leading-relaxed text-black/75">
              <p className="text">
                A collection of projects I&apos;ve worked on throughout my
                development journey. From contributing to existing applications
                to building ideas from scratch, each one has given me the
                opportunity to learn, experiment, and improve my skills.
              </p>
            </div>
          </div>
          <div className="flex flex-row gap-x-2 mt-2 md:mt-4">
            <a
              href="/works"
              className="bg-transparent border border-brand text-brand hover:bg-brand hover:text-white rounded-md shadow-sm px-6 sm:px-8 py-2.5 text-sm sm:text-base transition-colors duration-200 text"
            >
              Explore My Works
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section3;
