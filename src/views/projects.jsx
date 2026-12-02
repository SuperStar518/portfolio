"use client";
import { useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import projects from "@/data/projects";

const CircularGallery = dynamic(
  () => import("@/components/CircularGallery/CircularGallery"),
  { ssr: false }
);

/* ═══════════════════════════════════════════════
   MAIN PROJECTS PAGE — CircularGallery
   ═══════════════════════════════════════════════ */
export default function ProjectsPage() {
  const router = useRouter();

  const items = useMemo(
    () =>
      projects.map((p) => ({
        image: p.image_url || `https://picsum.photos/seed/${p.id}/800/600?grayscale`,
        text: p.title,
      })),
    []
  );

  const handleItemClick = useCallback((idx) => {
    const item = projects[idx];
    if (item?.id) router.push(`/project/${item.id}`);
  }, [router]);

  return (
    <>
      <section className="relative w-full overflow-hidden" style={{ height: "100svh" }}>
        {/* Gallery */}
        <div className="absolute inset-0">
          {items.length > 0 ? (
            <CircularGallery
              items={items}
              bend={3}
              textColor="gradient"
              borderRadius={0.05}
              font="500 40px 'Inter', sans-serif"
              scrollSpeed={2}
              scrollEase={0.05}
              onItemClick={handleItemClick}
              activeIndex={0}
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-white/30 text-xs tracking-[0.3em] uppercase">
              No projects yet.
            </div>
          )}
        </div>

        {/* Top fade */}
        <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#080808] via-[#080808]/70 to-transparent pointer-events-none z-10" />

        {/* Heading — desktop only */}
        <div className="hidden md:block absolute top-0 left-0 px-6 md:px-20 pt-24 md:pt-28 pointer-events-none z-20">
          <p className="font-sans text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-2 md:mb-3 font-medium">
            Creative
          </p>
          <h1
            className="font-sans font-black tracking-tighter text-white leading-none"
            style={{ fontSize: "clamp(2rem, 8vw, 8rem)" }}
          >
            Archive.
          </h1>
        </div>

        {/* Mobile: section title in top nav area */}
        <div className="md:hidden absolute top-0 left-0 right-0 px-6 pt-20 pointer-events-none z-20 flex items-center justify-between">
          <div>
            <p className="text-[9px] text-[#ff6b1a] tracking-[0.4em] uppercase font-medium">Creative</p>
            <p className="text-white font-black tracking-tighter text-2xl leading-none">Archive.</p>
          </div>
        </div>

        {/* Simple Drag / Swipe Indicator — desktop only */}
        <div className="absolute bottom-[3vh] left-1/2 -translate-x-1/2 pointer-events-none z-20 hidden md:flex items-center gap-4 opacity-100">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="opacity-70">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div className="w-14 h-6 rounded-full border border-white/50 flex items-center justify-center relative bg-black/40 backdrop-blur-md">
            <motion.div
              animate={{ x: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-[#ff6b1a] rounded-full"
            />
          </div>

          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="opacity-70">
            <path d="M5 12H19M19 12L12 19M19 12L12 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>
    </>
  );
}
