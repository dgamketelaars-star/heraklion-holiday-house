import heroImg from "@/assets/pool-terrace.jpg";

const facts = ["Studio for 2", "Private roof garden & plunge pool", "5 min walk to the Old Town"];

const HeroSection = () => (
  <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-foreground">
    <img
        src={heroImg}
        alt="Sunny rooftop terrace with a plunge pool, a shaded lounge and sun loungers under a clear blue sky"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" aria-hidden />
    <div className="absolute inset-0 hidden bg-gradient-to-r from-black/45 via-black/10 to-transparent md:block" aria-hidden />

    <div className="container relative z-10 pb-12 pt-32 text-white md:pb-20">
      <p className="rise text-sm font-medium text-white/85 md:text-base">Heraklion, Crete</p>
      <h1 className="rise rise-1 mt-3 max-w-[14ch] font-display text-[clamp(2.75rem,8vw,5.75rem)] font-semibold leading-[0.95]">
        Holiday House <span className="font-medium italic">&amp; Roof Garden</span>
      </h1>
      <p className="rise rise-2 mt-6 max-w-[46ch] text-lg font-light leading-relaxed text-white/90">
        A sun‑drenched studio with its own rooftop terrace and pool, a short walk from the heart of Heraklion.
      </p>
      <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
        <a href="#availability" className="btn-primary">Check availability</a>
        <a href="#gallery" className="btn-ghost-light">See the photos</a>
      </div>
      <ul className="rise rise-3 mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/25 pt-5 text-sm text-white/85">
        {facts.map((f) => (
          <li key={f} className="flex items-center gap-6">
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HeroSection;
