"use client";

import { stackRows } from "@/lib/data";
import { useProgress } from "./fx";


export default function Band() {
  const ref = useProgress<HTMLDivElement>((r, vh) => (vh - r.top) / (vh + r.height));
  return (
    <div ref={ref} className="band" aria-hidden="true">
      {stackRows.map((row) => <p key={row}>{`${row}  ${row}`}</p>)}
    </div>
  );
}
