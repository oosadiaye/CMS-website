export default function PageHero({ title, subtitle, bgImage }) {
  return (
    <section className="relative bg-primary-800 py-20 md:py-28 overflow-hidden">
      {bgImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 via-primary-800/55 to-primary-700/40" />
        </>
      )}
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 font-[var(--font-heading)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-primary-100 text-lg max-w-2xl mx-auto drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
