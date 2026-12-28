import bedroomImg from "@/assets/bedroom-wide.jpg";
import loungeImg from "@/assets/terrace-lounge.jpg";

const facts = [
  { term: "Sleeps", value: "2 guests" },
  { term: "Layout", value: "Open-plan studio" },
  { term: "Outdoors", value: "Private roof garden" },
];

const AboutSection = () => (
  <section id="about" className="section">
    <div className="container grid items-center gap-14 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-5">
        <h2 className="section-title">
          Your home in the heart of <span className="font-normal italic">Crete</span>
        </h2>
        <p className="section-lede">
          A beautifully renovated studio in Heraklion: bright, comfortable and finished with modern touches and a warm
          Mediterranean character. Every detail is chosen to make your stay effortless.
        </p>
        <p className="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">
          Upstairs, the roof garden is yours alone: a plunge pool, sun loungers and a shaded lounge for morning coffee,
          sunset drinks or an afternoon in the Cretan sun.
        </p>
        <dl className="mt-10 grid grid-cols-3 divide-x divide-border border-y border-border">
          {facts.map((f) => (
            <div key={f.term} className="px-4 py-4 first:pl-0">
              <dt className="text-xs text-muted-foreground">{f.term}</dt>
              <dd className="mt-1 font-display text-lg font-semibold leading-tight md:text-xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative md:col-span-6 md:col-start-7">
        <img
          src={bedroomImg}
          alt="Bright studio with a double bed, teal bedspread and ocean wave artwork"
          width={1051}
          height={702}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-sm object-cover md:w-[82%]"
        />
        <img
          src={loungeImg}
          alt="Shaded rooftop lounge with cushioned pallet sofas and a wooden coffee table"
          width={1059}
          height={794}
          loading="lazy"
          className="absolute -bottom-10 right-0 hidden aspect-square w-[46%] rounded-sm object-cover ring-8 ring-background md:block"
        />
      </div>
    </div>
  </section>
);

export default AboutSection;
