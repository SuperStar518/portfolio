// ─────────────────────────────────────────────
//  ABOUT SECTION — edit everything here
// ─────────────────────────────────────────────

import {
  SiReact, SiNextdotjs, SiJavascript, SiTailwindcss,
  SiFlutter, SiShopify, SiPython, SiCplusplus,
  SiHtml5, SiCss, SiTypescript, SiPhp, SiKotlin,
  SiGit, SiDocker, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiMysql, SiRedis,
  SiVercel, SiPostman,
} from "react-icons/si";
import { FaAws, FaJava, FaShoppingCart } from "react-icons/fa";
import { TbSql } from "react-icons/tb";

export const SECTION = {
  label: "About Me",
};

export const HEADING = {
  line1: "見えない",
  line2: "ものを、",
  line3: "つくる。",   // ghost (outline) style
};

// *word* = highlighted/bold in BlurText
export const BIO = [
    "シニアソフトウェアエンジニアとして、10年以上にわたりソフトウェアの設計・開発・スケーリングに携わってきました。技術力とプロダクト視点の両方を大切にしながら、規模を問わず、安定して動き、拡張しやすく、長く保守できるシステムづくりを心がけています。",
  "これまでの10年間で、SaaS、EC、フィンテック、ヘルスケア、エンタープライズ向けシステムなど、さまざまな業界で数多くの本番システムに関わってきました。要件定義やシステム設計から、開発、リリース、その後の運用・保守まで、一通りの工程を経験しています。",
  "フルスタックエンジニアとして、特にバックエンドの設計、REST・GraphQL API、データベース設計、クラウドインフラ、そしてモダンなフロントエンドを得意としています。その場しのぎの修正で技術的負債を増やすのではなく、シンプルで、テストがしっかりしていて、安全で、変更に強いシステムをつくることを大事にしています。",
  "どのプロジェクトでも、エンジニアとしての規律とビジネスへの理解の両方を持って取り組むようにしています。複雑な要件を現実的な技術に落とし込み、パフォーマンス・セキュリティ・使いやすさのバランスを取ること。そして、チームやコードベースをまたいでコード品質、わかりやすいドキュメント、一貫したアーキテクチャを保つことを重視しています。",
  "クラウド、CI/CDパイプライン、コンテナ技術、DevOpsの経験も豊富です。デプロイを速く、安全に、何度でも同じように行える仕組みを自動化し、チームが安心して機能をリリースでき、ダウンタイムも最小限に抑えられる環境を整えてきました。",
  "日々の開発業務に加えて、ソフトウェアアーキテクチャや分散システム、AIを活用した開発など、新しい技術にも強い関心があります。新しいツールや設計パターン、フレームワークは積極的に試し、現場で本当に役立つ技術を取り入れるようにしています。",
  "実装だけでなく、テックリードとしてのチーム牽引、エンジニアの育成、コードレビュー、他部署との連携にも携わってきました。複雑なプロジェクトでは、プロダクトマネージャーやデザイナー、関係者の方々と密にやり取りしながら、技術的な判断をビジネスの目標やスケジュールとしっかり結びつけてきました。",
  "仕事をするうえで大切にしているのは、信頼性、わかりやすさ、当事者意識、そして改善し続ける姿勢です。良いソフトウェアとは、ユーザーにその存在を意識させないもの。速くて、安定していて、直感的に使えるものだと考えています。同時に、保守するエンジニアにとっても読みやすく、理解しやすいものであるべきです。技術的な質の高さと確実に届けること、その両立を常に意識しています。",
  "これからも学び続け、実際の課題に向き合いながら、システム設計、クラウドアーキテクチャ、データエンジニアリング、セキュリティ、チームづくりの分野で経験を広げていきたいと考えています。目指しているのは、ビジネスに確かな価値をもたらし、安心してスケールでき、長く使い続けられるソフトウェアをつくることです。"
];

export const TECH = [
  { name: "React",          icon: SiReact },
  { name: "Next.js",        icon: SiNextdotjs },
  { name: "JavaScript",     icon: SiJavascript },
  { name: "TypeScript",     icon: SiTypescript },
  { name: "HTML5",          icon: SiHtml5 },
  { name: "CSS3",           icon: SiCss },
  { name: "Tailwind CSS",   icon: SiTailwindcss },
  { name: "Node.js",        icon: SiNodedotjs },
  { name: "Express",        icon: SiExpress },
  { name: "Flutter",        icon: SiFlutter },
  { name: "Shopify",        icon: SiShopify },
  { name: "ECCUBE",         icon: FaShoppingCart },
  { name: "Python",         icon: SiPython },
  { name: "Java",           icon: FaJava },
  { name: "C++",            icon: SiCplusplus },
  { name: "PHP",            icon: SiPhp },
  { name: "Kotlin",         icon: SiKotlin },
  { name: "SQL",            icon: TbSql },
  { name: "MongoDB",        icon: SiMongodb },
  { name: "PostgreSQL",     icon: SiPostgresql },
  { name: "MySQL",          icon: SiMysql },
  { name: "Git",            icon: SiGit },
  { name: "Docker",         icon: SiDocker },
  { name: "Vercel",         icon: SiVercel },
  { name: "AWS",            icon: FaAws },
  { name: "Postman",        icon: SiPostman },
];

export const EXPERIENCE = [
  { role: "Senior Software Engineer",   period: "2024 – Present" },
  { role: "FullStack Developer",        period: "2020 – 2024" },
  { role: "Frontend Developer",         period: "2016 – 2020" },
];
