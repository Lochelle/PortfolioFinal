import FloatingSidebar from "@/components/custom/floating-sidebar";
import type { ReactNode } from "react";

export default function HomeGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <FloatingSidebar />
      {children}
    </>
  );
}
