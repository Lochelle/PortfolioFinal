import { gsap, useGSAP } from "@/lib/gsap";
import { Ref, useImperativeHandle, useRef } from "react";

export type SlideHandle = {
  enter: () => void;
  exit: () => void;
  hasExitAnimation?: boolean;
};

type Section1Props = {
  ref?: Ref<SlideHandle>;
};

const Section2 = ({ ref }: Section1Props) => {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const t1 = gsap.timeline({ paused: true });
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
    <div className="flex flex-col md:py-32 md:px-64 px-6" ref={container}>
      <div className="md:grid grid-cols-2 flex flex-col md:gap-x-16 gap-y-16 w-full md:items-center items-start justify-center invisible cont">
        <div className="flex flex-col md:gap-y-4 gap-y-2 md:items-end items-start">
          <p className="font-ibm-mono text-black/50 tracking-tighter control">
            <span className="md:text-5xl text-3xl text-brand">02</span> / ABOUT
          </p>
          <div className="flex flex-col md:text-end md:gap-y-8 gap-y-2">
            <div className="leading-none md:text-[56px] text-5xl">
              <h1 className="font-space-grotesk font-semibold leading-none text">
                Somewhere Between Curiousity, Coffee and Lines of{" "}
                <span className="text-brand">Code...</span>
              </h1>
            </div>
            <div className="flex flex-col gap-y-4">
              <p className="text">
                When I'm not writing code. You'll probably find me online,
                playing games, watching videos or just spending time doing
                things I enjoy like sleeping.
              </p>
              <p className="text">There's a bit more to me, though.</p>
            </div>
          </div>
          <div className="flex flex-row gap-x-2">
            <a
              href="/about"
              className="bg-transparent border border-brand text-brand hover:bg-brand/75 rounded-md shadow-lg drop-shadow-lg px-8 py-2 hover:text-white text"
            >
              Know more
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section2;
