import { gsap, useGSAP } from "@/lib/gsap";
import { Ref, useImperativeHandle, useRef } from "react";
import { SOCIAL_LINKS } from "./floating-sidebar";
export type SlideHandle = {
  enter: () => void;
  exit: () => void;
  hasExitAnimation?: boolean;
};

type Section4Props = {
  ref?: Ref<SlideHandle>;
};

const Section4 = ({ ref }: Section4Props) => {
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
              04
            </span>{" "}
            / CONTACTS
          </p>
          <div className="flex flex-col md:text-center gap-y-4 md:gap-y-6 w-full max-w-[720px]">
            <div className="leading-[1.08] text-4xl sm:text-5xl lg:text-[56px]">
              <h1 className="font-space-grotesk font-semibold leading-[1.08] text">
                Let&apos;s Get in <span className="text-brand">Touch</span>
              </h1>
            </div>
            <div className="flex flex-col gap-y-3 sm:gap-y-4 text-sm sm:text-base leading-relaxed text-black/75">
              <p className="text">
                Have a project in mind, an opportunity to share, or just want to
                say hello? Feel free to reach out. I'd be happy to hear from
                you!
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-y-2 md:gap-y-4 text-black/75 items-start md:items-center justify-center text text-sm sm:text-base">
            {SOCIAL_LINKS.map((item, i) => {
              const Icon = item.icon;
              const isExternal = item.href.startsWith("http");
              const email = item.href.startsWith("mailto:")
                ? item.href.split(":")[1]
                : null;
              return (
                <div className="flex flex-row gap-x-2 group relative" key={i}>
                  <div className="flex flex-row gap-x-1 items-center justify-center">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                    <p>{item.label}:</p>
                  </div>
                  <a
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="relative group-hover:text-brand group-hover:font-semibold transition-all duration-200"
                  >
                    <span className="line-clamp-1">{email ?? item.href}</span>
                    <span className="absolute -bottom-1 md:-bottom-2 w-full left-0 h-0.5 origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100 bg-brand" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section4;
