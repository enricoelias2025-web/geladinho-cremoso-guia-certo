type Media = readonly [src: string, alt: string];

function RecipeGroup({ images, width, height, duplicate = false }: {
  images: readonly Media[];
  width: number;
  height: number;
  duplicate?: boolean;
}) {
  return <div className="recipe-group" aria-hidden={duplicate || undefined}>
    {images.map(([src, alt]) => <div className="recipe-slide" key={`${duplicate ? "copy-" : ""}${src}`}>
      <img src={src} alt={duplicate ? "" : alt} width={width} height={height} loading="lazy" decoding="async" />
    </div>)}
  </div>;
}

/** Continuous CSS-only loop: no buttons, zoom, timers or heavy animation library. */
export function MediaCarousel({ images, label, width, height }: {
  images: readonly Media[];
  label: string;
  width: number;
  height: number;
}) {
  return <div className="recipe-marquee mt-7" role="region" aria-label={label} aria-roledescription="carrossel contínuo">
    <div className="recipe-marquee-track">
      <RecipeGroup images={images} width={width} height={height} />
      <RecipeGroup images={images} width={width} height={height} duplicate />
    </div>
  </div>;
}
