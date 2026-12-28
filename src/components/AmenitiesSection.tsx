import { Car, CookingPot, Droplets, ShowerHead, Sun, Tv, Wifi, Wind } from "lucide-react";

const groups = [
  {
    title: "Inside",
    items: [
      { icon: Wind, label: "Air conditioning" },
      { icon: Wifi, label: "Free Wi‑Fi" },
      { icon: CookingPot, label: "Fully equipped kitchen" },
      { icon: Tv, label: "Smart TV" },
      { icon: ShowerHead, label: "Modern bathroom" },
    ],
  },
  {
    title: "Outside",
    items: [
      { icon: Droplets, label: "Private plunge pool" },
      { icon: Sun, label: "Sun loungers & parasol" },
      { icon: Car, label: "Free parking" },
    ],
  },
];

const AmenitiesSection = () => (
  <section id="amenities" className="section">
    <div className="container grid gap-12 md:grid-cols-12">
      <div className="md:col-span-4">
        <h2 className="section-title">Everything you need</h2>
        <p className="section-lede">Comfortable for a week, easy for a weekend.</p>
      </div>
      <div className="grid gap-10 sm:grid-cols-2 md:col-span-7 md:col-start-6">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="border-b border-border pb-3 font-display text-2xl font-semibold">{g.title}</h3>
            <ul>
              {g.items.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4 border-b border-border/70 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AmenitiesSection;
