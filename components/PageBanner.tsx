interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
}

export default function PageBanner({ eyebrow, title, description }: Props) {
  return (
    <section className="bg-ink-900 py-20 text-white">
      <div className="container-x text-center">
        {eyebrow && (
          <span className="eyebrow text-gold-400">{eyebrow}</span>
        )}
        <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{title}</h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
