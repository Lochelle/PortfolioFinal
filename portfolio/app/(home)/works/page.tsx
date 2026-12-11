"use client";
import { gsap, useGSAP } from "@/lib/gsap";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

type Work = {
  label: string;
  description: string;
  role: string;
  year: string;
  href: string;
  location: string;
};

export const works: Work[] = [
  {
    label: "Quark",
    description:
      "Contributed to the development of an e-commerce and Point-of-Sale (POS) platform for medical supplies. Developed backend services, database operations, and AI-powered product search functionality using OpenAI's ChatGPT API, Flask, React, and MongoDB.",
    role: "Programmer",
    year: "April 2023 – June 2023",
    href: "",
    location: "Baybay City, Leyte",
  },
  {
    label: "DOIFY",
    description:
      "Developed features for an automated project management and invoicing web application, including project tracking, time-based task management, and PDF invoice generation. Worked on backend APIs, authentication, database operations, and frontend development using Flask, React, and MongoDB.",
    role: "Freelance Programmer",
    year: "June 2023 – July 2023",
    href: "",
    location: "Baybay City, Leyte",
  },
  {
    label: "Fruitful Cups",
    description:
      "Contributed to the development of a Point-of-Sale (POS) system for fruit sales. Developed backend services, CRUD operations, authentication, and frontend-backend integrations using Django, React, and MongoDB.",
    role: "Programmer / Full-Stack Developer",
    year: "July 2023 – September 2023",
    href: "",
    location: "Baybay City, Leyte",
  },
  {
    label: "Full Scale",
    description:
      "Worked with the backend development team to build an internal company event management system. Developed CRUD functionalities, managed SQL database operations, and implemented backend features for event management and employee notifications using ASP.NET and SQL.",
    role: "Intern Programmer",
    year: "September 2023 – January 2024",
    href: "https://fullscale.ph",
    location: "Cebu City, Cebu",
  },
  {
    label: "Joanne Car Rental Services",
    description:
      "Developed a customized car rental web application featuring user and vehicle management, booking workflows, and reservation validation to prevent scheduling conflicts. Built backend services and integrated frontend components using Django, React, and MongoDB.",
    role: "Freelance Full-Stack Developer",
    year: "March 2024 – November 2024",
    href: "",
    location: "Tacloban City, Leyte",
  },
  {
    label: "QBDrive",
    description:
      "Developed and integrated backend services and frontend features for a vehicle booking platform. Implemented secure authentication, reservation management, date-range validation, and vehicle availability filtering using FastAPI, Next.js, and MongoDB.",
    role: "Full-Stack Developer",
    year: "November 2024 – June 2026",
    href: "",
    location: "Baybay City, Leyte",
  },
  {
    label: "Mobile Feed Detection App with CNN",
    description:
      "Contributed to the development and evaluation of CNN-based feed classification models using ResNet and MobileNetV3. Integrated trained machine learning models into FastAPI backend services for image classification and supported mobile and web application development using React Native and Next.js.",
    role: "Project Assistant II / Programmer",
    year: "March 2025 – April 2026",
    href: "",
    location: "VSU, Baybay City, Leyte",
  },
  {
    label: "ArangKada",
    description:
      "Developed backend services and RESTful APIs for an on-demand delivery and logistics platform. Implemented delivery request management, rider assignment, booking workflows, and route generation through OSRM integration. Contributed to web and cross-platform mobile development using FastAPI, Next.js, React Native, Expo, and MongoDB.",
    role: "Programmer / Full-Stack Developer",
    year: "June 2026 – Present",
    href: "https://arangkada.qbdrive.org",
    location: "Baybay City, Leyte",
  },
];

const WorksPage = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.set(".cont", {
        visibility: "visible",
      })
        .from(".title", {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
        })
        .from(
          ".intro",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.45",
        );

      gsap.utils.toArray<HTMLElement>(".work-item").forEach((item) => {
        gsap.from(item, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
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
        <div className="flex flex-col gap-y-12">
          <header className="flex flex-col gap-y-3 title">
            <p className="font-ibm-mono text-xs uppercase tracking-widest text-black/50">
              02 / Selected Projects
            </p>
            <h1 className="font-space-grotesk text-6xl sm:text-7xl md:text-8xl font-semibold tracking-tight leading-none text-brand">
              Works
            </h1>
          </header>

          <p className="text-base leading-relaxed text-black/80 intro">
            Here&apos;s a closer look at some projects I&apos;ve been involved
            in, from developing applications with a team to bringing ideas to
            life from scratch. Each project represents a different experience
            and a chance to explore, learn, and grow as a developer.
          </p>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {works.map((work, i) => {
              const hasLink = work.href !== "";
              const indexLabel = String(i + 1).padStart(2, "0");

              const content = (
                <div className="flex flex-col gap-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-ibm-mono text-xs text-brand">
                      {indexLabel}
                    </span>
                    <span className="font-ibm-mono text-xs text-black/50">
                      {work.year}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-space-grotesk text-2xl sm:text-3xl font-semibold tracking-tight text-black transition-colors duration-200 group-hover:text-brand">
                      {work.label}
                    </h2>
                    {hasLink && (
                      <ArrowUpRight
                        size={18}
                        className="mt-1.5 shrink-0 text-black/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      />
                    )}
                  </div>

                  <p className="font-ibm-mono text-xs text-black/60">
                    {work.role}
                    <span className="mx-2 text-brand">·</span>
                    {work.location}
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed text-black/75">
                    {work.description}
                  </p>
                </div>
              );

              if (hasLink) {
                return (
                  <a
                    key={work.label}
                    href={work.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block py-8 transition-colors work-item"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <article key={work.label} className="py-8 work-item">
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorksPage;
