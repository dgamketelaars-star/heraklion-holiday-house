import { useState, type FormEvent } from "react";
import type { DateRange } from "react-day-picker";
import { addDays, format, isValid, parseISO, startOfDay } from "date-fns";
import { CheckCircle2, Send } from "lucide-react";
import { MAX_GUESTS, overlapsBooked } from "@/data/property";

interface Props {
  stay: DateRange | undefined;
  onStayChange: (range: DateRange | undefined) => void;
}

type Errors = Partial<Record<"name" | "email" | "checkin" | "checkout", string>>;

const iso = (d?: Date) => (d ? format(d, "yyyy-MM-dd") : "");
const parse = (v: string) => {
  const d = parseISO(v);
  return isValid(d) ? d : undefined;
};

const ContactSection = ({ stay, onStayChange }: Props) => {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ name: string; dates: string } | null>(null);
  const todayIso = iso(startOfDay(new Date()));

  const validate = (data: FormData): Errors => {
    const e: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name) e.name = "Please tell us your name.";
    if (!email) e.email = "We need an email address to reply to you.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "This email address looks incomplete, for example name@example.com.";
    if (!stay?.from) e.checkin = "Choose your arrival date.";
    if (!stay?.to) e.checkout = "Choose your departure date.";
    else if (stay.from && stay.to <= stay.from) e.checkout = "Departure must be after arrival.";
    else if (stay.from && overlapsBooked(stay.from, stay.to))
      e.checkout = "Part of this stay is already booked. Try other dates in the calendar above.";
    return e;
  };

  const handleSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const e = validate(data);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) return document.getElementById(first)?.focus();
    setSent({
      name: String(data.get("name")).trim().split(" ")[0],
      dates: `${format(stay!.from!, "d MMM")} – ${format(stay!.to!, "d MMM yyyy")}`,
    });
  };

  const fieldProps = (id: keyof Errors) => ({
    id,
    name: id,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    className: "field",
  });

  const ErrorText = ({ id }: { id: keyof Errors }) =>
    errors[id] ? (
      <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
        {errors[id]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section">
      <div className="container grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="section-title">Request to book</h2>
          <p className="section-lede">
            Questions, or ready to reserve? Send a request and we’ll get back to you within 24 hours.
          </p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {sent ? (
            <div className="rounded-sm border border-border bg-card p-8 md:p-12" role="status">
              <CheckCircle2 className="h-8 w-8 text-primary" strokeWidth={1.5} aria-hidden />
              <p className="mt-4 font-display text-3xl font-semibold">Thank you, {sent.name}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Your request for {sent.dates} is in. We’ll reply by email within 24 hours.
              </p>
              <p className="mt-6 text-sm text-muted-foreground">
                This site is a portfolio demo, so no message was actually sent.
              </p>
              <button
                type="button"
                className="mt-6 text-sm underline underline-offset-4 hover:text-primary"
                onClick={() => {
                  setSent(null);
                  onStayChange(undefined);
                }}
              >
                Start a new request
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">Name</label>
                <input {...fieldProps("name")} type="text" autoComplete="name" />
                <ErrorText id="name" />
              </div>
              <div>
                <label htmlFor="email" className="field-label">Email</label>
                <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" />
                <ErrorText id="email" />
              </div>
              <div>
                <label htmlFor="checkin" className="field-label">Arrival</label>
                <input
                  {...fieldProps("checkin")}
                  type="date"
                  min={todayIso}
                  value={iso(stay?.from)}
                  onChange={(e) => onStayChange({ from: parse(e.target.value), to: stay?.to })}
                />
                <ErrorText id="checkin" />
              </div>
              <div>
                <label htmlFor="checkout" className="field-label">Departure</label>
                <input
                  {...fieldProps("checkout")}
                  type="date"
                  min={stay?.from ? iso(addDays(stay.from, 1)) : todayIso}
                  value={iso(stay?.to)}
                  onChange={(e) => onStayChange({ from: stay?.from, to: parse(e.target.value) })}
                />
                <ErrorText id="checkout" />
              </div>
              <div>
                <label htmlFor="guests" className="field-label">Guests</label>
                <select id="guests" name="guests" className="field" defaultValue={String(MAX_GUESTS)}>
                  {Array.from({ length: MAX_GUESTS }, (_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1} {i === 0 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="field-label">
                  Message <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <textarea id="message" name="message" rows={4} className="field resize-y" />
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className="btn-primary">
                  <Send className="h-4 w-4" aria-hidden /> Send request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
