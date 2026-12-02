// Gallery pieces cropped from each WORKS slide: laptop mockup, mobile screens, phone mockup.
const shots = (id) =>
  ["desktop", "screen-1", "screen-2", "screen-3", "phone"].map((n) => `/projects/${id}/${n}.webp`);

// Screenshots taken from the live sites: desktop view, long desktop page, long mobile page.
const siteShots = (id, kinds = ["desktop", "desktop-long", "mobile-long"]) =>
  kinds.map((n) => `/projects/${id}/${n}.webp`);

// category: "homepage" (ホームページ制作) | "ec" (ECサイト制作) | "system" (システム開発)
// Used to group projects in the home page's Work section.
const projects = [
  {
    id: "karico",
    category: "system",
    title: "KARICO",
    description: "スーツケースやGoPro、ポケトークなどの旅行グッズをレンタルできるサービスのサイトです。カテゴリとレンタル期間を指定するだけで、借りられる商品をすぐに探せる検索機能を用意しました。予約から配送、返却までのシステム開発を担当し、公開後の保守・運用も引き続き行っています。",
    image_url: "/projects/1.png",
    gallery: shots("karico"),
    services: "System Development, Maintenance & Operation",
    client: "KARICO",
    link: "https://www.karico.jp/",
  },
  {
    id: "hadomu-food",
    category: "ec",
    title: "Hadomu Service",
    description: "沖縄の郷土料理「ジーマーミ豆腐」を製造・販売する会社の公式ECサイトです。常温・冷蔵、ギフト用など種類の多い商品を、一覧から比べて選べる構成にしています。朝食向けのアレンジ提案など、商品の魅力が伝わるコンテンツも掲載しました。カート機能をはじめとするシステム開発と、公開後の保守・運用を担当しています。",
    image_url: "/projects/2.png",
    gallery: shots("hadomu-food"),
    services: "System Development, Maintenance & Operation",
    client: "Hadomu Food Service",
    link: "https://hadm.jp/",
  },
  {
    id: "the-huge-club",
    category: "system",
    title: "The HUGE CLUB",
    description: "株式会社HUGEが運営する飲食店で使える会員制公式予約システムです。エリアやブランドから店舗を探してそのまま予約でき、飲食代金に応じた「無期限ポイント」が貯まる仕組みを備えています。公式アプリとも連携し、会員登録からログイン、予約、ポイント管理までをスムーズに利用できるよう開発しました。",
    image_url: "/projects/3.png",
    gallery: shots("the-huge-club"),
    services: "E-commerce Site Development",
    client: "HUGE",
    link: "https://thehugeclub.com/",
  },
  {
    id: "kanazawa-university",
    category: "homepage",
    title: "金沢大学 受験生特設サイト",
    description: "金沢大学を志望する受験生に向けた特設サイトです。「ここで出会い未来を創る。」というコンセプトのもと、学域・学類の紹介やキャンパスの魅力、入試に関するお知らせをわかりやすくまとめました。親しみやすいイラストと写真を組み合わせ、受験生が大学での学びや生活を具体的にイメージできるデザインにしています。",
    image_url: "/projects/4.png",
    gallery: shots("kanazawa-university"),
    services: "Site Development",
    client: "Kanazawa University",
    link: "https://examination.w3.kanazawa-u.ac.jp/",
  },
  {
    id: "kobe-college",
    category: "homepage",
    title: "Kobe College",
    description: "神戸女学院大学 文学部 英文学科の魅力を伝える特設サイトです。「広がり、変わる、私の世界」をテーマに、在学生インタビューや、留学・就職などの数字で見る英文学科を紹介しています。柔らかな色づかいと余白を活かしたデザインで、学科の雰囲気が自然に伝わるよう仕上げました。",
    image_url: "/projects/5.png",
    gallery: shots("kobe-college"),
    services: "Site Development",
    client: "Kobe College",
    link: "https://e.kobe-c.ac.jp/",
  },
  {
    id: "perse",
    category: "ec",
    title: "パース公式サイト",
    description: "コスメブランド「perse」の公式サイトです。ブランドの世界観が伝わるよう、ビジュアルを大きく見せるレイアウトにしています。アイシャドウパレットやリップバームなどの商品ページから、そのまま購入まで進めます。PCとスマートフォンのどちらでも見やすく、操作しやすいレスポンシブデザインで構築しました。",
    image_url: "/projects/6.png",
    gallery: shots("perse"),
    services: "Site Development",
    client: "perse",
    link: "https://perseofficial.jp",
  },

  // ── Main image: device mockup (same layout as 1–6.png); gallery: screenshots of the live site ──
  {
    id: "paperless-post",
    category: "ec",
    title: "Paperless Post",
    description: "招待状やグリーティングカードをオンラインで作成・送信できるサービスのサイトです。クリスマスパーティーや誕生日など、シーンごとにデザインを探せるカテゴリ構成で、ギフトとしても使える豊富なテンプレートを揃えています。出欠管理（RSVP）までWeb上で完結できる、イベント準備をまるごと支えるプラットフォームです。",
    image_url: "/projects/7.png",
    gallery: siteShots("paperless-post"),
    services: "Online Invitations, Gift",
    link: "https://www.paperlesspost.com/",
  },
  {
    id: "1stdibs",
    category: "ec",
    title: "1stDibs",
    description: "アンティーク家具やビンテージ品、アート、ジュエリーなどを扱う高級マーケットプレイスです。世界中のディーラーが出品する膨大な商品を、カテゴリや「Curated Just for You」のおすすめから快適に探せます。フロントエンドはReactで構築され、商品一覧から詳細ページまでスムーズに閲覧できる設計です。",
    image_url: "/projects/8.png",
    gallery: siteShots("1stdibs"),
    services: "React, Marketplace",
    link: "https://www.1stdibs.com/",
  },
  {
    id: "dermame",
    category: "ec",
    title: "Dermame",
    description: "スキンケアやヘアケア、ビューティーサプリメントなどを扱うUAEのオンラインビューティーストアです。Shopifyで構築され、セール情報やベストセラー、ブランドごとの商品を見やすく並べています。わかりやすいカテゴリ導線とカート機能で、目的の商品をすぐに購入できます。",
    image_url: "/projects/9.png",
    gallery: siteShots("dermame"),
    services: "Shopify, Skincare EC",
    link: "https://dermame.com/",
  },
  {
    id: "nice-one",
    category: "ec",
    title: "Nice One",
    description: "サウジアラビア発のコスメ・ビューティー通販サイトです。アラビア語の右から左へ読むレイアウト（RTL）に対応し、キャンペーンバナーや、割引率・残り時間を表示した商品カードを洗練されたデザインでまとめています。メイク、スキンケア、香水など幅広いカテゴリを快適に探せます。",
    image_url: "/projects/10.png",
    gallery: siteShots("nice-one"),
    services: "Cosmetics EC, RTL Design",
    link: "https://niceonesa.com/",
  },
  {
    id: "doo-nails",
    category: "ec",
    title: "DOONAILS",
    description: "ドイツのネイルブランド「DOONAILS」の公式オンラインショップです。ソフトジェルのプレスオンネイルやUVジェルストリップなど、サロンに行かずに自宅で楽しめるネイル商品を販売しています。季節のビジュアルを大きく見せるスライダーやベストセラー紹介で、ブランドの世界観が伝わる構成です。",
    image_url: "/projects/11.png",
    gallery: siteShots("doo-nails"),
    services: "Cosmetics EC",
    link: "https://www.doonails.com/",
  },
  {
    id: "sneak-in-peace",
    category: "ec",
    title: "Sneak in Peace",
    description: "スニーカーやファッションアイテムを扱うショップサイトです。ページ全体にライブ配信「Sneak TV」を流し、配信中に紹介されたアイテムをその場で確認・購入できるライブコマースの仕組みが特徴です。配信スケジュールの表示にも対応し、見て楽しく買いやすい体験をつくっています。",
    image_url: "/projects/12.png",
    gallery: siteShots("sneak-in-peace", ["desktop", "desktop-long"]),
    services: "Live Streaming, EC",
    link: "https://www.sneakinpeace.com/",
  },
  {
    id: "sqm-nutrition",
    category: "homepage",
    title: "SQM Nutrition",
    description: "植物栄養（肥料）を手がけるSQMの製品紹介サイトです。「Ultrasol」「Qrop」「Speedfol」などのブランドや、施肥方法ごとのソリューションを整理し、農業関係者が目的の製品を見つけやすい構成にしています。国・地域ごとの表示切り替えや、購入先（Where to buy）の案内にも対応しています。",
    image_url: "/projects/13.png",
    gallery: siteShots("sqm-nutrition"),
    services: "Product Site, Multi-region",
    link: "https://sqmnutrition.com/",
  },
];

export default projects;

export function getProject(id) {
  return projects.find((p) => String(p.id) === String(id)) || null;
}
