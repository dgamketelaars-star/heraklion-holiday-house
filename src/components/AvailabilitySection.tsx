import { DayPicker, type DateRange } from "react-day-picker";
import { addMonths, differenceInCalendarDays, format, isSameDay, startOfDay, startOfMonth } from "date-fns";
import { ArrowRight } from "lucide-react";
import { bookedRanges, overlapsBooked } from "@/data/property";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface Props {
  stay: DateRange | undefined;
  onStayChange: (range: DateRange | undefined) => void;
  onContinue: () => void;
}

const today = startOfDay(new Date());
const fmt = (d: Date) => format(d, "EEE d MMM yyyy");

const AvailabilitySection = ({ stay, onStayChange, onContinue }: Props) => {
  const twoMonths = useMediaQuery("(min-width: 768px)");
  const complete = stay?.from && stay?.to;
  const nights = complete ? differenceInCalendarDays(stay.to!, stay.from!) : 0;

  const handleSelect = (range: DateRange | undefined, day: Date) => {
    // After a complete selection, a new click starts a fresh stay.
    if (complete) return onStayChange({ from: day, to: undefined });
    if (range?.from && range.to) {
      if (isSameDay(range.from, range.to)) return onStayChange({ from: range.from, to: undefined });
      if (overlapsBooked(range.from, range.to)) return onStayChange({ from: day, to: undefined });
    }
    onStayChange(range);
  };

  return (
    <section id="availability" className="section">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="section-title">Plan your stay</h2>
          <p className="section-lede">
            Pick your arrival and departure dates. Struck-through days are already booked.
          </p>

          <div className="mt-8 rounded-sm border border-border bg-card p-6" aria-live="polite">
            {complete ? (
              <>
                <p className="text-sm text-muted-foreground">Your stay</p>
                <p className="mt-1 font-display text-2xl font-semibold leading-tight">
                  {fmt(stay.from!)} <span className="text-muted-foreground">→</span> {fmt(stay.to!)}
                </p>
                <p className="mt-2 text-sm tabular">
                  {nights} {nights === 1 ? "night" : "nights"} · up to 2 guests
                </p>
              </>
            ) : stay?.from ? (
              <>
                <p className="text-sm text-muted-foreground">Arriving {fmt(stay.from)}</p>
                <p className="mt-1 font-display text-2xl font-semibold leading-tight">Now pick your departure date</p>
              </>
            ) : (
              <>
                <p className="text-sm text-muted-foreground">No dates selected</p>
                <p className="mt-1 font-display text-2xl font-semibold leading-tight">Select your arrival date</p>
              </>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" className="btn-primary" disabled={!complete} onClick={onContinue}>
                Request these dates <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
              {stay?.from && (
                <button
                  type="button"
                  className="min-h-12 px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  onClick={() => onStayChange(undefined)}
                >
                  Clear dates
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="cal lg:col-span-8">
          <DayPicker
            mode="range"
            selected={stay}
            onSelect={handleSelect}
            numberOfMonths={twoMonths ? 2 : 1}
            weekStartsOn={1}
            fromMonth={startOfMonth(today)}
            toMonth={addMonths(today, 11)}
            disabled={[{ before: today }, ...bookedRanges]}
            modifiers={{ booked: bookedRanges, past: { before: today } }}
            modifiersClassNames={{ booked: "is-booked", past: "is-past" }}
            showOutsideDays={false}
          />
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-[2px] border border-border bg-background" aria-hidden /> Available
            </li>
            <li className="flex items-center gap-2">
              <span className="legend-swatch-booked h-4 w-4 rounded-[2px]" aria-hidden /> Booked
            </li>
            <li className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-[2px] bg-primary" aria-hidden /> Your dates
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AvailabilitySection;
