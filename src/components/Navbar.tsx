import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "The studio" },
  { href: "#gallery", label: "Gallery" },
  { href: "#amenities", label: "Amenities" },
  { href: "#availability", label: "Availability" },
  { href: "#location", label: "Location" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300",
        solid ? "bg-background/95 shadow-[0_1px_0_hsl(var(--border))] backdrop-blur-md" : "bg-gradient-to-b from-black/50 to-transparent",
      )}
    >
      <div className="container flex h-[var(--header-h)] items-center justify-between gap-6">
        <a
          href="#top"
          className={cn("inline-block py-2 font-display text-xl font-semibold transition-colors", solid ? "text-foreground" : "text-white")}
        >
          Holiday House <span className="italic">Heraklion</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm underline-offset-[6px] transition-colors hover:underline",
                solid ? "text-muted-foreground hover:text-foreground" : "text-white/85 hover:text-white",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className={cn(
              "btn min-h-10 px-5",
              solid ? "bg-primary text-primary-foreground hover:bg-ocean-dark" : "bg-white text-foreground hover:bg-white/90",
            )}
          >
            Request to book
          </a>
        </nav>

        <button
          type="button"
          className={cn("-mr-2 grid h-11 w-11 place-items-center lg:hidden", solid ? "text-foreground" : "text-white")}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <div className="container flex flex-col py-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-border/70 text-base text-foreground last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mb-2 mt-3">
            Request to book
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
