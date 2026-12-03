import PageShell from "@/components/PageShell";
import ContactPage from "@/views/contact";

export const metadata = {
  title:       "Contact — Software Engineer",
  description: "Get in touch with Matsuyama Kazuhiro to hire a software engineer. Available for projects worldwide. Fast response, competitive pricing.",
  keywords:    ["software engineer", "fullstack developer", "DevOps", "CICD", "Matsuyama Kazuhiro about"],
  alternates:  { canonical: "https://matsuyama-kazuhiro.vercel.app//contact" },
  openGraph: {
    title: "Hire Matsuyama Kazuhiro — Software engineer",
    description: "Contact Matsuyama Kazuhiro for Software engineer. Available worldwide.",
  },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
