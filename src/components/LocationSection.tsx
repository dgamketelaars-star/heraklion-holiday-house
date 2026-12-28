import { MapPin } from "lucide-react";

const highlights = [
  { name: "Heraklion Old Town", distance: "5 min walk" },
  { name: "Koules Fortress & harbour", distance: "10 min walk" },
  { name: "Knossos Palace", distance: "10 min drive" },
  { name: "Ammoudara Beach", distance: "10 min drive" },
  { name: "Cretaquarium", distance: "15 min drive" },
  { name: "Heraklion Airport", distance: "15 min drive" },
];

const LocationSection = () => (
  <section id="location" className="section bg-secondary">
    <div className="container grid items-start gap-12 md:grid-cols-12">
      <div className="md:col-span-5">
        <h2 className="section-title">
          Perfectly placed in <span className="font-normal italic">Heraklion</span>
        </h2>
        <p className="section-lede">
          A quiet neighbourhood, minutes from the city’s lively centre. Ancient history, tavernas and beaches are all
          within easy reach.
        </p>
        <ul className="mt-8">
          {highlights.map((h) => (
            <li key={h.name} className="flex items-baseline justify-between gap-4 border-b border-sand-dark py-3.5">
              <span className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 translate-y-0.5 text-primary" strokeWidth={1.5} aria-hidden />
                {h.name}
              </span>
              <span className="whitespace-nowrap text-sm text-muted-foreground tabular">{h.distance}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-[340px] overflow-hidden rounded-sm bg-sand-dark md:col-span-6 md:col-start-7 md:h-[520px]">
        <iframe
          title="Map of Heraklion, Crete"
          src="https://www.google.com/maps?q=Heraklion,+Crete,+Greece&z=13&output=embed"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
);

export default LocationSection;
