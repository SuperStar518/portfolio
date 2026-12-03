import { Suspense } from "react";
import Cursor from "../../components/Cursor";
import Navbar from "../../components/Navbar";
import ProjectsPage from "../../views/projects";

export const metadata = {
  title:       "Projects — Software Engineer",
  description: "Explore detailed case studies of Matsuyama Kazuhiro's projects",
  keywords:    ["software engineer", "fullstack developer", "DevOps", "CICD", "Matsuyama Kazuhiro about"],
  alternates:  { canonical: "https://matsuyama-kazuhiro.vercel.app//projects" },
  openGraph: {
    title: "Projects — Software Engineer",
    description: "React、Shopify、EC-CUBE、Laravelを使って開発しています。確かな実装力とモダンなUI/UXデザインを組み合わせて、スマホでもPCでも快適に使える、使いやすくて動作の速いWebアプリケーションをつくっています。",
  },
};

export default function Page() {
  return (
    <main>
      <div className="grain-overlay" />
      <Cursor />
      <Navbar />
      <div className="relative z-10">
        <Suspense fallback={<div className="min-h-screen bg-[#060606]" />}>
          <ProjectsPage />
        </Suspense>
      </div>
    </main>
  );
}
