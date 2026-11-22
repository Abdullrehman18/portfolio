export const HeroSection = () => (
  <section id="hero" data-shot="hero" className="chapter chapter-hero">
    <div className="hero-copy">
      <h1 className="font-display text-[clamp(2.6rem,6.2vw,7rem)] leading-[0.92] font-extrabold">
        Abdul
        <br />
        Rehman
      </h1>
      <p className="mt-3 text-xl leading-snug font-semibold text-balance lg:mt-7 lg:text-3xl">
        Web developer who also builds games and 3D.
      </p>
      <p className="mt-2 max-w-md leading-normal lg:mt-4 lg:text-lg">
        I study computer science in Karachi and teach web development at Computer Collegiate.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 lg:mt-8 lg:gap-3">
        <a href="#work" className="button-primary">
          View my work
        </a>
        <a href="#contact" className="button-secondary">
          Contact me
        </a>
      </div>
    </div>
  </section>
);
