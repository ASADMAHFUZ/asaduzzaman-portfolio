function ProductCover() {
  return (
    <img
      src="/images/product-design-collage-2.png"
      alt=""
      className="h-full w-full object-cover object-center"
    />
  );
}

function PosterCover({ src, position = 'object-center' }) {
  return <img src={src} alt="" className={`h-full w-full object-cover ${position}`} />;
}

const COVERS = {
  'product-designing': ProductCover,
  'ux-ui-design': () => <PosterCover src="/images/ux-ui-collage.png" />,
  'graphic-design': () => <PosterCover src="/images/graphic-design-collage.png" />,
  'ai-development': () => <PosterCover src="/images/ai-development-collage.png" />,
  'product-management': () => <PosterCover src="/images/product-management-collage.png" />,
};

export default function ServiceCover({ service }) {
  const Visual = COVERS[service.slug] || ProductCover;

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#141618]">
      <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#FF8D5E]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-[#FF6B6B]/10 blur-3xl" />
      <div className="relative grid min-h-[460px] lg:min-h-[520px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-end p-7 sm:p-10 lg:p-14">
          <h1 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-gray-300 sm:text-lg">
            {service.description}
          </p>
        </div>
        <div className="relative min-h-[240px] lg:min-h-0">
          <div className="absolute inset-0">
            <Visual />
          </div>
        </div>
      </div>
    </section>
  );
}
