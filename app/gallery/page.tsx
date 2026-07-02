import PageBanner from "@/components/PageBanner";

const ITEMS = Array.from({ length: 9 }).map((_, i) => i);

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Gallery"
        title="A Glimpse Inside JNU Hospital"
        description="Explore our facilities, infrastructure and the people who make patient care possible."
      />
      <section className="section-pad">
        <div className="container-x grid grid-cols-2 gap-4 sm:grid-cols-3">
          {ITEMS.map((i) => (
            <div
              key={i}
              className="aspect-square rounded-xl2 bg-gradient-to-br from-primary-100 to-primary-300"
            />
          ))}
        </div>
      </section>
    </>
  );
}
