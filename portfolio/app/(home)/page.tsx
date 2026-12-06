"use client";
import Section1, { type SlideHandle } from "@/components/custom/section1";
import Section2 from "@/components/custom/section2";
import Section3 from "@/components/custom/section3";
import { gsap, Observer, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(SlideHandle | null)[]>([]);

  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>(".slide");
      if (slides.length <= 1) return;

      let currentIndex = 0;
      let isAnimating = false;

      gsap.set(slides, { autoAlpha: 0, zIndex: 0 });
      gsap.set(slides[0], { autoAlpha: 1, zIndex: 1 });

      const goToSlide = async (nextIndex: number) => {
        if (
          isAnimating ||
          nextIndex === currentIndex ||
          nextIndex < 0 ||
          nextIndex >= slides.length
        ) {
          return;
        }

        isAnimating = true;
        const outgoingIndex = currentIndex;
        const outgoing = slides[outgoingIndex];
        const incoming = slides[nextIndex];
        currentIndex = nextIndex;

        await slideRefs.current[outgoingIndex]?.exit();

        gsap.set(incoming, { zIndex: 2 });
        gsap.set(outgoing, { zIndex: 1 });

        await new Promise<void>((resolve) => {
          gsap
            .timeline({
              defaults: { duration: 0.65, ease: "power2.inOut" },
              onComplete: () => {
                gsap.set(outgoing, { zIndex: 0 });
                gsap.set(incoming, { zIndex: 1 });
                resolve();
              },
            })
            .to(outgoing, { autoAlpha: 0 }, 0)
            .fromTo(incoming, { autoAlpha: 0 }, { autoAlpha: 1 }, 0);
        });

        await slideRefs.current[nextIndex]?.enter();
        isAnimating = false;
      };

      const observer = Observer.create({
        target: window,
        type: "wheel,touch",
        wheelSpeed: -1,
        tolerance: 10,
        preventDefault: true,
        onUp: () => goToSlide(currentIndex + 1),
        onDown: () => goToSlide(currentIndex - 1),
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
      <div className="presentation relative h-screen overflow-hidden">
        <section className="slide absolute inset-0 z-[1] bg-white">
          <Section1
            ref={(el) => {
              slideRefs.current[0] = el;
            }}
          />
        </section>

        <section className="slide absolute inset-0 bg-gray-100 opacity-0 invisible">
          <Section2 />
        </section>

        <section className="slide absolute inset-0 bg-black text-white opacity-0 invisible">
          <Section3 />
        </section>
      </div>
    </main>
  );
}
