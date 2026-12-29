"use client";

import { cn } from "@/lib/utils";
import { Briefcase, Home, Mail, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SVGProps } from "react";

const GitHubIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const ROUTE_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/works", label: "Works", icon: Briefcase },
];

export const SOCIAL_LINKS = [
  {
    href: "https://github.com/Lochelle",
    label: "GitHub",
    icon: GitHubIcon,
  },
  {
    href: "https://linkedin.com/in/ajamoscowork-914905268",
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  // {
  //   href: "https://facebook.com",
  //   label: "Facebook",
  //   icon: FacebookIcon,
  // },
  {
    href: "mailto:ajamoscowork@gmail.com",
    label: "Email",
    icon: Mail,
  },
];

const FloatingSidebar = () => {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    <aside
      aria-label="Floating navigation"
      className={cn(
        "fixed z-40 flex items-center border border-black/10 bg-white/80 backdrop-blur-md drop-shadow-md shadow-sm transition-all duration-300",
        // Mobile: bottom floating dock
        "bottom-4 left-1/2 -translate-x-1/2 flex-row gap-1 rounded-full px-3 py-2",
        // Desktop: left floating vertical rail
        "md:bottom-auto md:left-6 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2 md:flex-col md:gap-2 md:px-2 md:py-3",
      )}
    >
      <nav aria-label="Pages" className="flex flex-row md:flex-col gap-1">
        {ROUTE_LINKS.map(item => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "group relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-200",
                isActive
                  ? "bg-brand text-white"
                  : "text-black/60 hover:bg-black/5 hover:text-black",
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              <span className="pointer-events-none hidden md:block absolute left-full ml-3 whitespace-nowrap rounded-md border border-black/10 bg-white px-2.5 py-1 font-ibm-mono text-xs text-black opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div
        role="separator"
        className="mx-1 h-5 w-px bg-black/10 md:mx-0 md:my-1 md:h-px md:w-5"
      />

      <div className="flex flex-row md:flex-col gap-1">
        {SOCIAL_LINKS.map(item => {
          const Icon = item.icon;
          const isExternal = item.href.startsWith("http");

          return (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="group relative flex h-9 w-9 items-center justify-center rounded-full text-black/60 transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              <span className="pointer-events-none hidden md:block absolute left-full ml-3 whitespace-nowrap rounded-md border border-black/10 bg-white px-2.5 py-1 font-ibm-mono text-xs text-black opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};

export default FloatingSidebar;
