type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  meta?: string;
};

export function PageHero({ eyebrow, title, lead, meta }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <div className="page-hero__lead">
          <p>{lead}</p>
          {meta ? <span>{meta}</span> : null}
        </div>
      </div>
    </section>
  );
}

