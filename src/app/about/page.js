import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

export const metadata = {
  title:       "About — Software Engineer",
  description: "React、Shopify、EC-CUBE、Laravelを使って開発しています。確かな実装力とモダンなUI/UXデザインを組み合わせて、スマホでもPCでも快適に使える、使いやすくて動作の速いWebアプリケーションをつくっています。",
  keywords:    ["software engineer", "fullstack developer", "DevOps", "CICD", "Matsuyama Kazuhiro about"],
  alternates:  { canonical: "https://matsuyama-kazuhiro.vercel.app//about" },
  openGraph: {
    title: "About Matsuyama Kazuhiro — Software Engineer",
    description: "React、Shopify、EC-CUBE、Laravelを使って開発しています。確かな実装力とモダンなUI/UXデザインを組み合わせて、スマホでもPCでも快適に使える、使いやすくて動作の速いWebアプリケーションをつくっています。",
  },
};

export default function Page() {
  return (
    <PageShell>
      <style>{`.bottom-blur { display: none !important; }`}</style>
      <AboutPage />
    </PageShell>
  );
}
