"use client";

import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export type NavItem = {
  index: number;
  code: string;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { index: 0, code: "01", label: "Intro" },
  { index: 1, code: "02", label: "Works" },
  { index: 2, code: "03", label: "Contact Me" },
];

type NavbarProps = {
  activeIndex?: number;
  onSelectSlide?: (index: number) => void;
  isDark?: boolean;
};

const Navbar = ({
  activeIndex = 0,
  onSelectSlide,
  isDark = false,
}: NavbarProps) => {
  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md transition-colors duration-500",
        isDark
          ? "bg-black/70 text-white border-white/15"
          : "bg-transparent text-black border-black/10",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-16"
      >
        <button
          type="button"
          onClick={() => onSelectSlide?.(0)}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="font-space-grotesk text-lg font-semibold tracking-tight text-brand">
            Lusil
          </span>
          <span
            className={cn(
              "hidden sm:inline-block font-ibm-mono text-xs tracking-tighter transition-colors duration-500",
              isDark ? "text-white/50" : "text-black/50",
            )}
          >
            / {String(activeIndex + 1).padStart(2, "0")}
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeIndex === item.index;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  onClick={() => onSelectSlide?.(item.index)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative flex items-center gap-1.5 py-1 font-ibm-mono text-xs uppercase tracking-wider transition-opacity duration-300 cursor-pointer",
                    isActive
                      ? "opacity-100 text-brand"
                      : "opacity-45 hover:opacity-85 hover:text-brand/50",
                  )}
                >
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      isDark ? "text-white/50" : "",
                    )}
                  >
                    {item.code}
                  </span>
                  <span className="transition-colors duration-500">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-300",
                      isDark ? "bg-white" : "bg-brand",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            onClick={() => onSelectSlide?.(2)}
            className={cn(
              "px-4 py-2 font-ibm-mono text-xs uppercase tracking-wider border transition-colors duration-500 cursor-pointer",
              isDark
                ? "bg-white text-black border-white/25 hover:bg-white/90"
                : "bg-black text-white border-black/25 hover:bg-black/90",
            )}
          >
            Contact
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
