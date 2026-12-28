import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";
import img1 from "@/assets/bedroom-main.jpg";
import img2 from "@/assets/bedroom-kitchen.jpg";
import img3 from "@/assets/kitchen.jpg";
import img4 from "@/assets/bathroom.jpg";
import img5 from "@/assets/terrace-lounge.jpg";
import img6 from "@/assets/terrace-sunbeds.jpg";
import img7 from "@/assets/terrace-overview.jpg";
import img8 from "@/assets/pool-terrace.jpg";

const images = [
  { src: img8, alt: "Plunge pool on the roof terrace with the lounge and loungers behind", span: "md:col-span-2 md:row-span-2" },
  { src: img1, alt: "Double bed with fresh towels and ocean wave artwork", span: "" },
  { src: img2, alt: "Open-plan studio with bed and kitchenette", span: "" },
  { src: img5, alt: "Shaded rooftop lounge with pallet sofas", span: "col-span-2" },
  { src: img7, alt: "Wide view of the roof terrace with gazebo and parasol", span: "md:col-span-2 md:row-span-2" },
  { src: img3, alt: "Fully equipped kitchen", span: "" },
  { src: img4, alt: "Modern bathroom", span: "" },
  { src: img6, alt: "Sun loungers under a parasol on the terrace", span: "md:col-span-2" },
];

const GallerySection = () => {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndex = useRef(0);
  if (index !== null) lastIndex.current = index;

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <section id="gallery" className="section bg-secondary">
      <div className="container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">Take a look inside</h2>
          <p className="text-sm text-muted-foreground">{images.length} photos · select one to enlarge</p>
        </div>

        <ul className="mt-12 grid auto-rows-[44vw] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <li key={img.src} className={cn(i === 0 && "col-span-2 row-span-2", img.span)}>
              <button
                ref={(el) => (tiles.current[i] = el)}
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block h-full w-full overflow-hidden rounded-sm"
                aria-label={`Enlarge photo: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-sm bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[hsl(220_25%_8%/0.94)]" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 outline-none md:p-10"
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              tiles.current[lastIndex.current]?.focus();
            }}
          >
            {index !== null && (
              <>
                <Dialog.Title className="sr-only">{images[index].alt}</Dialog.Title>
                <figure className="flex max-h-full flex-col items-center">
                  <img
                    src={images[index].src}
                    alt={images[index].alt}
                    className="max-h-[78vh] w-auto max-w-full rounded-sm object-contain"
                  />
                  <figcaption className="mt-4 flex items-center gap-4 text-sm text-white/80">
                    <span className="tabular">
                      {index + 1} / {images.length}
                    </span>
                    <span>{images[index].alt}</span>
                  </figcaption>
                </figure>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-sm text-white hover:bg-white/10 md:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-sm text-white hover:bg-white/10 md:right-6"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
                <Dialog.Close
                  className="absolute right-3 top-3 grid h-12 w-12 place-items-center rounded-sm text-white hover:bg-white/10 md:right-6 md:top-6"
                  aria-label="Close gallery"
                >
                  <X className="h-6 w-6" />
                </Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
};

export default GallerySection;
