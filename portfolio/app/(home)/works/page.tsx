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

const works: Work[] = [
  {
    label: "Quark",
    description:
      "Designed and implemented the backend of a POS and E-Commerce prototype. Formulated the organization's overall technology strategy and ensured its technology systems were scalable, secure, and aligned with business objectives.",
    role: "Programmer",
    year: "April 2023 – June 2023",
    location: "Baybay City, Leyte",
    href: "",
  },
  {
    label: "DOIFY",
    description:
      "Developed a web application to automate projects, tasks, and their respective invoices. Assisted in software architecture documentation and designed the backend and initial frontend.",
    role: "Freelance Programmer",
    year: "June 2023 – July 2023",
    location: "Baybay City, Leyte",
    href: "",
  },
  {
    label: "Fruitful Cups",
    description:
      "Worked as a full-stack developer and assisted in designing the software architecture.",
    role: "Programmer",
    year: "July 2023 – September 2023",
    location: "Baybay City, Leyte",
    href: "",
  },
  {
    label: "Full Scale",
    description:
      "Worked as a backend developer assigned to an ASP.NET development team.",
    role: "Intern Programmer",
    year: "September 2023 – January 2024",
    location: "Cebu City, Cebu",
    href: "https://fullscale.ph",
  },
  {
    label: "Joanne Car Rental Services",
    description:
      "Worked as a freelance full-stack developer, developing the backend with Django and the frontend with Vite + React.",
    role: "Freelance Full-Stack Developer",
    year: "March 2024 – November 2024",
    location: "Tacloban City, Leyte",
    href: "",
  },
  {
    label: "QBDrive",
    description:
      "Worked as a full-stack developer using FastAPI for the backend and Next.js for the frontend.",
    role: "Programmer",
    year: "November 2024 – June 2026",
    location: "Baybay City, Leyte",
    href: "",
  },
  {
    label: "Mobile Feed Detection App with CNN",
    description:
      "Developed a mobile application using React Native, a web application using Next.js, and a backend server using FastAPI.",
    role: "Project Assistant II | Programmer",
    year: "March 2025 – April 2026",
    location: "VSU, Baybay City, Leyte",
    href: "",
  },
  {
    label: "ArangKada",
    description:
      "Worked as a freelance full-stack developer, developing the backend with FastAPI and the frontend with Next.js.",
    role: "Freelance Full-Stack Developer",
    year: "June 2026 – Present",
    location: "Baybay City, Leyte",
    href: "https://arangkada.qbdrive.org",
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
