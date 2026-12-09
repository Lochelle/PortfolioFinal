import { ExternalLink } from "lucide-react";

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
    href: "",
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
    description: "Worked as a programmer.",
    role: "Programmer",
    year: "June 2026 – Present",
    location: "Baybay City, Leyte",
    href: "",
  },
];

const page = () => {
  return (
    <div className="md:py-32 md:px-64 px-4 py-16 flex flex-col">
      <div className="flex flex-col gap-y-8 items-center cont">
        <div className="flex flex-col md:w-[720px]">
          <div className="flex flex-col gap-y-16">
            <h1 className="md:text-9xl text-8xl font-space-grotesk text-brand title">
              Works
            </h1>
            <div className="flex flex-col gap-y-4">
              Here's a closer look of some projects I've been involved in, from
              developing applications with a team to bringing ideas to life from
              scratch. Each project represents a different experience and a
              chance to explore, learn, and grow as a developer.
            </div>
            <div className="flex flex-col gap-y-8 md:pb-0 pb-8">
              {works.map((d, i) => {
                return (
                  <a
                    href={d.href !== "" ? d.href : "#"}
                    className="flex flex-col gap-y-2"
                    key={i}
                  >
                    <p className="text-4xl font-ibm-mono font-semibold text-brand">
                      {d.label}
                      {d.href !== "" && (
                        <ExternalLink
                          size={20}
                          className="text-brand inline ml-2"
                        />
                      )}
                    </p>
                    <p className="text-black/75 text-sm">
                      {d.role} <span className="text-brand mx-2">•</span>
                      {d.location} <span className="text-brand mx-2">•</span>
                      {d.year}
                    </p>
                    <p className="">{d.description}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
