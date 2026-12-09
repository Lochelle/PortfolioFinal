"use client";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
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

const experiences = [
  "Work on both frontend and backend development.",
  "Contribute to existing applications and develop new features.",
  "Build applications and projects from scratch.",
  "Explore different technologies, tools, and development frameworks.",
  "Collaborate with other developers and startup teams.",
  "Gain practical experience in designing, developing, and maintaining applications.",
];

const page = () => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const t1 = gsap.timeline();
      t1.set(".cont", {
        visibility: "visible",
      }).from(".title", {
        y: 30,
        opacity: 0,
        duration: 1,
      });

      gsap.from(".text", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: {
          each: 0.3,
        },
        delay: 0.5,
        scrollTrigger: {
          trigger: ".text",
          toggleActions: "play none none reverse",
        },
      });

      const exp = gsap.from(".experiences", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: {
          each: 0.3,
        },
        paused: true,
      });
      ScrollTrigger.create({
        trigger: ".experiences",
        start: "top 80%",
        toggleActions: "play none none reverse",
        onEnter: () => {
          exp.timeScale(1).play();
        },
        onLeaveBack: () => {
          exp.timeScale(2).reverse();
        },
      });
      const sk = gsap.from(".skills", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: {
          each: 0.3,
        },
        paused: true,
      });
      ScrollTrigger.create({
        trigger: ".skills",
        start: "top 80%",
        toggleActions: "play none none reverse",
        onEnter: () => {
          sk.timeScale(1).play();
        },
        onLeaveBack: () => {
          sk.timeScale(2).reverse();
        },
      });

      const cv = gsap.from(".cv", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: {
          each: 0.3,
        },
        paused: true,
      });
      ScrollTrigger.create({
        trigger: ".cv",
        start: "top 80%",
        toggleActions: "play none none reverse",
        onEnter: () => {
          cv.timeScale(1).play();
        },
        onLeaveBack: () => {
          cv.timeScale(2).reverse();
        },
      });
    },

    { scope: container },
  );
  return (
    <div className="md:py-32 md:px-64 px-4 py-16 flex flex-col" ref={container}>
      <div className="flex flex-col gap-y-8 items-center invisible cont">
        <div className="flex flex-col md:w-[720px]">
          <div className="flex flex-col gap-y-16">
            <h1 className="md:text-9xl text-8xl font-space-grotesk text-brand title">
              About
            </h1>
            <div className="flex flex-col gap-y-4">
              <p className="text">
                When I was younger, I was always fascinated by video games. I
                could spend hours playing them, getting lost in their worlds,
                enjoying the gameplay, and discovering new things. Back then, I
                never really thought much about how they were made. I was just a
                kid who genuinely loved playing games. But as I grew older, I
                started becoming curious about what happened behind the screen.
                I began wondering how the characters moved, how the game
                mechanics worked, and how people were able to turn their ideas
                into something you could actually play.
              </p>
              <p className="text">
                That interest slowly began to develop during my junior high
                school years. We had a brief introduction to programming in one
                of our classes, where we learned a little about what it was and
                how it worked. The school I attended wasn't particularly focused
                on technology, and we only had one ICT subject throughout junior
                high. Still, that small introduction was enough to spark my
                curiosity.
              </p>
              <p className="text">
                Over time, that curiosity grew into an interest in technology,
                which eventually led me to programming. At some point, I
                realized that I didn't just want to enjoy the things other
                people created. I also wanted to learn how to create things
                myself. I wanted to understand the process behind the things
                that had fascinated me as a child.
              </p>
              <p className="text">
                Looking back, I never expected that something as simple as
                playing video games would influence the path I would take in
                life. What started as a childhood hobby eventually became the
                reason I developed an interest in programming. In a way, games
                didn't just entertain me growing up; they helped me discover
                what I wanted to pursue.
              </p>
            </div>
            <div className="flex flex-col gap-y-8">
              <div className="">
                <p className="font-ibm-mono text-brand font-semibold text-4xl experiences">
                  Experiences
                </p>
              </div>
              <div className="flex flex-col gap-y-4">
                <p className="experiences">
                  Since 2023, I've gained hands-on experience in software
                  development through freelance work and collaborations with
                  startup teams. Most of my experience has involved contributing
                  to existing projects, developing new features, improving
                  application functionality, and occasionally building
                  applications from the ground up.
                </p>
                <p className="experiences">
                  In those <span className="font-semibold">3 years</span>, I've
                  had the opportunity to:{" "}
                </p>
              </div>
              <ul className="flex flex-col md:gap-y-0 gap-y-2">
                {experiences.map((d, i) => {
                  return (
                    <li
                      className="flex flex-row gap-x-2 items-center experiences"
                      key={i}
                    >
                      <span className="text-brand">•</span>
                      <span>{d}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="flex flex-col gap-y-8">
              <div className="">
                <p className="font-ibm-mono text-brand font-semibold text-4xl skills">
                  Skills
                </p>
              </div>
              <div className="skills">
                {skills.map((skill, i) => {
                  return (
                    <span key={i} className="inline-block whitespace-nowrap">
                      <span className="">{skill}</span>
                      {i < skills.length - 1 && (
                        <span className="text-brand mx-2">/</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-y-8 md:pb-0 pb-8">
              <p className="font-ibm-mono text-brand font-semibold text-4xl cv">
                Want to know more?
              </p>
              <div className="flex flex-col gap-y-4 cv">
                <p>
                  If you want to know more about me, you can download my CV
                  here.
                </p>
                <div className="flex">
                  <a
                    href="#"
                    className="bg-transparent border border-brand text-brand hover:bg-brand/75 rounded-md shadow-lg drop-shadow-lg px-8 py-2 hover:text-white text"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
