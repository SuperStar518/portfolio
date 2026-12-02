"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTION } from "@/app/work/content";
import projects from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

const iconCls = "w-8 h-8 opacity-20 group-hover:opacity-60 transition-opacity duration-500";

// Projects are grouped by their `category` field in src/data/projects.js.
const CATEGORIES = [
  {
    key: "homepage",
    num: "01",
    label: "Homepage",
    title: "ホームページ制作",
    description:
      "企業や大学、ブランドの魅力をまっすぐ届けるWebサイトを制作します。伝えたい情報を整理し、写真やイラストを活かしたデザインで、PCでもスマートフォンでも見やすいサイトに仕上げます。",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className={iconCls}>
        <rect x="4" y="8" width="32" height="24" rx="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M4 14h32" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="9" cy="11" r="1.2" fill="currentColor"/>
        <circle cx="13" cy="11" r="1.2" fill="currentColor"/>
        <circle cx="17" cy="11" r="1.2" fill="currentColor"/>
      </svg>
    ),
  },
  {
    key: "ec",
    num: "02",
    label: "EC Site",
    title: "ECサイト制作",
    description:
      "商品の魅力が伝わり、迷わず購入まで進めるオンラインショップを構築します。商品一覧や詳細ページ、カート機能まで、お客様の使いやすさと日々の運営のしやすさの両方に配慮して設計します。",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className={iconCls}>
        <path d="M8 14h24l-2 20H10L8 14z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M14 14v-3a6 6 0 0112 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="15" cy="20" r="1.2" fill="currentColor"/>
        <circle cx="25" cy="20" r="1.2" fill="currentColor"/>
      </svg>
    ),
  },
  {
    key: "system",
    num: "03",
    label: "System",
    title: "システム開発",
    description:
      "予約・レンタル・会員管理・ポイントなど、事業に合わせたWebシステムを開発します。設計から開発、公開後の保守・運用まで一貫して担当し、安定したサービス運営を支えます。",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className={iconCls}>
        <rect x="5" y="6" width="30" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="5" y="24" width="30" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M20 16v8" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="11" r="1.2" fill="currentColor"/>
        <circle cx="10" cy="29" r="1.2" fill="currentColor"/>
        <path d="M16 11h14M16 29h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
].map((cat) => ({ ...cat, items: projects.filter((p) => p.category === cat.key) }));

export default function Work() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".work-item").forEach((item) => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: "top 90%", toggleActions: "play none none none" },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });

      gsap.to(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "bottom 80%",
          end: "bottom 20%",
          scrub: 1,
        },
        opacity: 0,
        y: -50,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="work-section"
      className="relative w-full min-h-screen px-10 md:px-20 pt-64 pb-72 flex flex-col justify-center"
    >
      <div className="max-w-4xl w-full">

        {/* Header */}
        <div className="mb-14 md:mb-20">
          <p className="font-sans text-[18px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">
            {SECTION.label}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2
              className="font-sans font-black tracking-tighter text-white leading-none"
              style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
            >
              {SECTION.heading}
            </h2>
          </div>
        </div>

        {/* 3 Category Cards */}
        <div className="flex flex-col">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.key}
              className="work-item group relative flex items-start gap-8 py-10 md:py-14 border-b border-white/8 hover:border-white/20 transition-all duration-500"
            >
              {/* Left orange accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-[#ff6b1a] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out" />

              {/* Number */}
              <div className="pl-3 shrink-0 w-8 pt-1">
                <span className="font-mono text-[10px] text-white/20 group-hover:text-[#ff6b1a] tracking-widest transition-colors duration-300">
                  {cat.num}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 translate-x-0 group-hover:translate-x-1.5 transition-transform duration-500 ease-out">
                <p className="font-sans text-[10px] text-white/30 group-hover:text-[#ff6b1a]/70 tracking-[0.4em] uppercase font-light mb-2 transition-colors duration-300">
                  {cat.label}
                </p>
                <h3 className="font-sans text-xl md:text-2xl font-black text-white tracking-wide mb-3 group-hover:text-white transition-colors duration-300">
                  {cat.title}
                </h3>
                <p className="font-sans text-sm text-white/35 group-hover:text-white/60 font-light leading-[1.9] max-w-2xl transition-colors duration-300">
                  {cat.description}
                </p>

                {/* Projects in this category */}
                {cat.items.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[10px] text-white/25 tracking-[0.2em] mb-3">
                      主な実績（{cat.items.length}件）
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {cat.items.map((p) => (
                        <li key={p.id}>
                          <Link
                            href={`/project/${p.id}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/10 text-xs text-white/50 hover:text-[#ff6b1a] hover:border-[#ff6b1a]/50 transition-colors duration-300"
                          >
                            {p.title}
                            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                              <path d="M2 8L8 2M8 2H4M8 2v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                            </svg>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Icon */}
              <div className="hidden md:flex shrink-0 items-center pt-2 text-white">
                {cat.icon}
              </div>
            </div>
          ))}

          {/* 4th item — View All Projects CTA */}
          <Link
            href="/projects"
            className="work-item group relative flex items-center gap-8 py-10 md:py-14 border-b border-white/8 hover:border-white/20 transition-all duration-500"
          >
            <div className="absolute left-0 top-0 bottom-0 w-px bg-[#ff6b1a] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out" />
            <div className="pl-3 shrink-0 w-8">
              <span className="font-mono text-[10px] text-white/20 group-hover:text-[#ff6b1a] tracking-widest transition-colors duration-300">→</span>
            </div>
            <div className="flex-1 translate-x-0 group-hover:translate-x-1.5 transition-transform duration-500 ease-out">
              <p className="font-sans text-[10px] text-white/30 group-hover:text-[#ff6b1a]/70 tracking-[0.4em] uppercase font-light mb-2 transition-colors duration-300">
                All Works
              </p>
              <h3 className="font-sans text-xl md:text-2xl font-black text-white tracking-wide group-hover:text-white transition-colors duration-300">
                実績一覧を見る
              </h3>
            </div>
            <div className="hidden md:flex items-center gap-2 text-white/20 group-hover:text-[#ff6b1a] transition-colors duration-300 pr-2">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M6 14h16M16 8l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>
        </div>

      </div>
    </section>
  );
}
