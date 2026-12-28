const links = [
  { href: "#about", label: "The studio" },
  { href: "#gallery", label: "Gallery" },
  { href: "#amenities", label: "Amenities" },
  { href: "#reviews", label: "Reviews" },
  { href: "#availability", label: "Availability" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Request to book" },
];

const FooterSection = () => (
  <footer className="bg-foreground py-14 text-white/75">
    <div className="container">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="font-display text-2xl font-semibold text-white">
            Holiday House <span className="font-medium italic">&amp; Roof Garden</span>
          </p>
          <p className="mt-1 text-sm">Heraklion, Crete, Greece</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1 hover:text-white hover:underline hover:underline-offset-4">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/60 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Holiday House Heraklion &amp; Roof Garden</p>
        <p>Portfolio project · reviews and availability are sample content</p>
      </div>
    </div>
  </footer>
);

export default FooterSection;
