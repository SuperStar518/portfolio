export default function SeoContent() {
  return (
    <div
      className="sr-only"
      aria-hidden="false"
      itemScope
      itemType="https://schema.org/Person"
    >
      {/* Force rebuild */}
      <h1 itemProp="name">Matsuyama Kazuhiro — Seniro Software Engineer</h1>
      
      <p itemProp="description">
        Webアプリケーション開発を軸に、システム設計からUXデザインまで一貫して手がけています。なかでも得意なのは、システムのパフォーマンス改善です。 ものづくりで大切にしているのは、利用者が増えても*安定*して動き、あとからでも手を入れやすいこと。使う人にも、運用するチームにも頼りにしてもらえるプロダクトを*目指*しています。 
        主にReact、Shopify、EC-CUBE、Laravelを使って開発しています。確かな実装力とモダンなUI/UXデザインを組み合わせて、スマホでもPCでも快適に使える、使いやすくて動作の速いWebアプリケーションをつくっています。 
      </p>

      <p itemProp="jobTitle">Seniro Software Engineer</p>

      <section aria-label="Services">
        <h2>Services — Hire Matsuyama Kazuhiro</h2>
        
        <article>
          <h3>Portfolio Design & Website Development</h3>
          <p>
            主にReact、Shopify、EC-CUBE、Laravelを使って開発しています。確かな実装力とモダンなUI/UXデザインを組み合わせて、スマホでもPCでも快適に使える、使いやすくて動作の速いWebアプリケーションをつくっています。 
          </p>
        </article>

        <article>
          <h3>Shopify Development</h3>
          <p>
            Custom Shopify themes with Liquid, e-commerce store setup, and storefront optimization for online businesses. Shopify Developer Kerala.
          </p>
        </article>
      </section>

      <section aria-label="Contact">
        <h2>Hire Matsuyama Kazuhiro — Contact Information</h2>
        <p>
          <span itemProp="url">https://matsuyama-kazuhiro.vercel.app/</span> |
          <span itemProp="email">cocomasubp[at]gmail.com</span> |
          Available for freelance projects worldwide
        </p>
      </section>
    </div>
  );
}
