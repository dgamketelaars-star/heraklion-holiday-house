import { Star } from "lucide-react";

const featured = {
  text: "The rooftop terrace is a dream. We spent every evening up there watching the sunset, and the studio was spotless and beautifully decorated.",
  author: "Maria & James",
  from: "London, UK",
};

const reviews = [
  {
    text: "Perfect location, walking distance to everything. The hosts thought of every detail, and the pool was a wonderful bonus after a day at Knossos.",
    author: "Sophie",
    from: "Berlin, Germany",
  },
  {
    text: "The kitchen had everything we needed, and the terrace lounge felt like our own private oasis. Highly recommended.",
    author: "Nikos & Elena",
    from: "Athens, Greece",
  },
];

const Stars = () => (
  <div className="flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className="h-4 w-4 fill-terracotta text-terracotta" aria-hidden />
    ))}
  </div>
);

const ReviewsSection = () => (
  <section id="reviews" className="section bg-secondary">
    <div className="container">
      <h2 className="section-title">Why guests love it</h2>

      <figure className="mt-12 max-w-4xl">
        <Stars />
        <blockquote className="mt-5 font-display text-3xl font-medium italic leading-snug md:text-[2.5rem]">
          “{featured.text}”
        </blockquote>
        <figcaption className="mt-6 text-sm">
          <span className="font-medium">{featured.author}</span>
          <span className="text-muted-foreground"> · {featured.from}</span>
        </figcaption>
      </figure>

      <div className="mt-16 grid gap-10 border-t border-sand-dark pt-10 md:grid-cols-2 md:gap-16">
        {reviews.map((r) => (
          <figure key={r.author}>
            <Stars />
            <blockquote className="mt-4 max-w-[52ch] leading-relaxed">“{r.text}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-medium">{r.author}</span>
              <span className="text-muted-foreground"> · {r.from}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
