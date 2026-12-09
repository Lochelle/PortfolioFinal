"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import { useRef } from "react";

const skills = [
  "Python",
  "JavaScript",
  "TypeScript",
  "C#",
  "ASP.NET",
  "FastAPI",
  "Django REST Framework",
  "TensorFlow",
  "MySQL",
  "MongoDB",
  "Next.js",
  "React",
  "React Native",
  "Expo",
  "Tailwind CSS",
  "TanStack Query",
  "Axios",
  "Git",
  "GitHub",
  "Postman",
  "MapLibre",
  "OSRM",
];

const experiencesList = [
  "Work on both frontend and backend development.",
  "Contribute to existing applications and develop new features.",
  "Build applications and projects from scratch.",
  "Explore different technologies, tools, and development frameworks.",
  "Collaborate with other developers and startup teams.",
  "Gain practical experience in designing, developing, and maintaining applications.",
];

const AboutPage = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const t1 = gsap.timeline();
      t1.set(".cont", {
        visibility: "visible",
      }).from(".title", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
      });

      gsap.from(".text", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: {
          each: 0.2,
        },
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".text",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".experiences", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: {
          each: 0.2,
        },
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".experiences",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".skills-section", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".skills-section",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: container },
  );

  return (
    <div
      className="min-h-screen px-6 pt-16 pb-28 md:pl-24 md:pr-12 md:py-28"
      ref={container}
    >
      <div className="mx-auto w-full max-w-2xl invisible cont">
        <div className="flex flex-col gap-y-14">
          <header className="flex flex-col gap-y-3 title">
            <p className="font-ibm-mono text-xs uppercase tracking-widest text-black/50">
              01 / Background
            </p>
            <h1 className="font-space-grotesk text-6xl sm:text-7xl md:text-8xl font-semibold tracking-tight leading-none text-brand">
              About
            </h1>
          </header>

          <section className="flex flex-col gap-y-5 text-base leading-relaxed text-black/80">
            <p className="text">
              When I was younger, I was always fascinated by video games. I
              could spend hours playing them, getting lost in their worlds,
              enjoying the gameplay, and discovering new things. Back then, I
              never really thought much about how they were made. I was just a
              kid who genuinely loved playing games. But as I grew older, I
              started becoming curious about what happened behind the screen. I
              began wondering how the characters moved, how the game mechanics
              worked, and how people were able to turn their ideas into
              something you could actually play.
            </p>
            <p className="text">
              That interest slowly began to develop during my junior high school
              years. We had a brief introduction to programming in one of our
              classes, where we learned a little about what it was and how it
              worked. The school I attended wasn&apos;t particularly focused on
              technology, and we only had one ICT subject throughout junior
              high. Still, that small introduction was enough to spark my
              curiosity.
            </p>
            <p className="text">
              Over time, that curiosity grew into an interest in technology,
              which eventually led me to programming. At some point, I realized
              that I didn&apos;t just want to enjoy the things other people
              created. I also wanted to learn how to create things myself. I
              wanted to understand the process behind the things that had
              fascinated me as a child.
            </p>
            <p className="text">
              Looking back, I never expected that something as simple as playing
              video games would influence the path I would take in life. What
              started as a childhood hobby eventually became the reason I
              developed an interest in programming. In a way, games didn&apos;t
              just entertain me growing up; they helped me discover what I
              wanted to pursue.
            </p>
          </section>

          <section className="flex flex-col gap-y-6 border-t border-black/10 pt-10">
            <div className="flex flex-col gap-y-1 experiences">
              <p className="font-ibm-mono text-xs uppercase tracking-widest text-black/50">
                02 / Track Record
              </p>
              <h2 className="font-space-grotesk text-2xl sm:text-3xl font-semibold tracking-tight text-brand">
                Experiences
              </h2>
            </div>

            <div className="flex flex-col gap-y-4 text-base leading-relaxed text-black/80">
              <p className="experiences">
                Since 2023, I&apos;ve gained hands-on experience in software
                development through freelance work and collaborations with
                startup teams. Most of my experience has involved contributing
                to existing projects, developing new features, improving
                application functionality, and occasionally building
                applications from the ground up.
              </p>
              <p className="experiences">
                In those{" "}
                <span className="font-semibold text-black">3 years</span>,
                I&apos;ve had the opportunity to:
              </p>
            </div>

            <ul className="flex flex-col gap-y-2.5 text-sm sm:text-base text-black/80 experiences">
              {experiencesList.map((item) => (
                <li key={item} className="flex items-start gap-x-3">
                  <span className="mt-0.5 font-ibm-mono text-xs text-brand">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-y-6 border-t border-black/10 pt-10 skills-section">
            <div className="flex flex-col gap-y-1">
              <p className="font-ibm-mono text-xs uppercase tracking-widest text-black/50">
                03 / Stack
              </p>
              <h2 className="font-space-grotesk text-2xl sm:text-3xl font-semibold tracking-tight text-brand">
                Skills
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-black/10 px-3 py-1 font-ibm-mono text-xs text-black/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
