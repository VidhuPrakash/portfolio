import type { ReactNode } from "react";
import { personalInfo } from "@/lib/data";

/** The signature being written: an animated image (scripts/bake-signature.mjs). The browser plays it, so a busy page cannot stall it. */
export default function Handwriting({ children }: { children?: ReactNode }) {
  return (
    <div className="handwriting" role="img" aria-label={`${personalInfo.fullName}, handwritten`}>
      {children}
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet="/signature.webp" />
        <img src="/signature-writing.webp" alt="" width={960} height={225} fetchPriority="low" />
      </picture>
    </div>
  );
}
