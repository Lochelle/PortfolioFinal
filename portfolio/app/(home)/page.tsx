"use client";
import Navbar from "@/components/custom/navbar";
import Section1, { type SlideHandle } from "@/components/custom/section1";
import Section2 from "@/components/custom/section2";
import Section3 from "@/components/custom/section3";
import Section4 from "@/components/custom/section4";
import { gsap, Observer, useGSAP } from "@/lib/gsap";
import { useRef, useState } from "react";

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(SlideHandle | null)[]>([]);
  const goToSlideRef = useRef<(index: number) => void>(() => {});
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>(".slide");
      if (slides.length <= 1) return;

      let currentIndex = 0;
      let lastWheelTime = 0;
      let transitionTl: gsap.core.Timeline | null = null;

      gsap.set(slides, { autoAlpha: 0, zIndex: 0 });
      gsap.set(slides[0], { autoAlpha: 1, zIndex: 1 });

      const goToSlide = (nextIndex: number, fromWheel = false) => {
        if (
          nextIndex === currentIndex ||
          nextIndex < 0 ||
          nextIndex >= slides.length
        ) {
          return;
        }

        if (fromWheel) {
          const now = performance.now();
          if (now - lastWheelTime < 300) return;
          lastWheelTime = now;
        }

        const wasInterrupted = Boolean(transitionTl?.isActive());
        if (transitionTl) {
          transitionTl.kill();
          gsap.killTweensOf(slides);
        }

        const outgoingIndex = currentIndex;
        const outgoing = slides[outgoingIndex];
        const incoming = slides[nextIndex];
        currentIndex = nextIndex;
        setActiveIndex(nextIndex);

        slides.forEach((slide, index) => {
          if (index !== outgoingIndex && index !== nextIndex) {
            gsap.set(slide, { autoAlpha: 0, zIndex: 0 });
          }
        });

        const outgoingHandle = slideRefs.current[outgoingIndex];
        outgoingHandle?.exit();

        const fadeDelay =
          !wasInterrupted && outgoingHandle?.hasExitAnimation ? 0.15 : 0;

        gsap.set(incoming, { zIndex: 2 });
        gsap.set(outgoing, { zIndex: 1 });

        transitionTl = gsap
          .timeline({
            onComplete: () => {
              gsap.set(outgoing, { zIndex: 0 });
              gsap.set(incoming, { zIndex: 1 });
              transitionTl = null;
            },
          })
          .add(() => {
            slideRefs.current[nextIndex]?.enter();
          }, fadeDelay)
          .to(
            outgoing,
            { autoAlpha: 0, duration: 0.5, ease: "power2.inOut" },
            fadeDelay,
          )
          .to(
            incoming,
            { autoAlpha: 1, duration: 0.5, ease: "power2.inOut" },
            fadeDelay,
          );
      };

      goToSlideRef.current = (index: number) => {
        goToSlide(index);
      };

      const observer = Observer.create({
        target: window,
        type: "wheel,touch",
        wheelSpeed: -1,
        tolerance: 10,
        preventDefault: true,
        onUp: () => goToSlide(currentIndex + 1, true),
        onDown: () => goToSlide(currentIndex - 1, true),
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement
        ) {
          return;
        }

        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowRight" ||
          e.key === "PageDown" ||
          e.key === " "
        ) {
          e.preventDefault();
          goToSlide(currentIndex + 1);
        } else if (
          e.key === "ArrowUp" ||
          e.key === "ArrowLeft" ||
          e.key === "PageUp"
        ) {
          e.preventDefault();
          goToSlide(currentIndex - 1);
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => {
        observer.kill();
        window.removeEventListener("keydown", handleKeyDown);
      };
    },
    { scope: container },
  );

  return (
    <main ref={container} className="h-screen overflow-hidden">
      <Navbar
        activeIndex={activeIndex}
        onSelectSlide={(index) => goToSlideRef.current(index)}
        isDark={false}
      />
      <div className="presentation relative h-screen overflow-hidden">
        <section className="slide absolute inset-0 z-[1] flex items-center justify-center">
          <Section1
            ref={(el) => {
              slideRefs.current[0] = el;
            }}
            onSelectSlide={(index) => goToSlideRef.current(index)}
          />
        </section>

        <section className="slide absolute inset-0 opacity-0 flex items-center justify-center invisible">
          <Section2
            ref={(el) => {
              slideRefs.current[1] = el;
            }}
          />
        </section>

        <section className="slide absolute inset-0 opacity-0 flex items-center justify-center invisible">
          <Section3
            ref={(el) => {
              slideRefs.current[2] = el;
            }}
          />
        </section>

        <section className="slide absolute inset-0 bg-gray-100 flex items-center justify-center opacity-0 invisible">
          <Section4
            ref={(el) => {
              slideRefs.current[3] = el;
            }}
          />
        </section>
      </div>
    </main>
  );
}
