import { publicAsset } from "../../../components/sitePaths";
import GalleryBackToTop from "../../../components/GalleryBackToTop";
import SectionEntrance from "../../../components/SectionEntrance";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections } from "../../../components/collections";
import gallery from "../../../components/collection-gallery.json";

export function generateStaticParams() {
  return collections.map(([slug]) => ({ slug }));
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = collections.find(([id]) => id === slug);
  if (!collection) notFound();
  const [, category, description, title = category] = collection;
  return (
    <main className="collection-page">
      <header className="collection-heading">
        <nav className="collection-return" aria-label="返回导航">
          <Link href="/works">返回目录</Link>
        </nav>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className="collection-images">
        {gallery[slug].map(({ src, width, height, fullWidth }, index) => (
          <figure key={src} className={fullWidth || width > height ? "collection-landscape" : undefined} data-enter>
            <Image src={publicAsset(src)} alt={title + "作品 " + (index + 1)} width={width} height={height}
              sizes={fullWidth || width > height ? "90vw" : "(max-width: 700px) 90vw, 44vw"}
              fetchPriority={index === 0 ? "high" : undefined} loading={index === 0 ? "eager" : "lazy"} />
          </figure>
        ))}
      </div>
      <GalleryBackToTop />
      <SectionEntrance />
    </main>
  );
}
