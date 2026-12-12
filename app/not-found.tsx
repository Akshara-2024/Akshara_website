import { Button } from "@/components/ui/Button";
import { Cloud, StarDoodle } from "@/components/ui/Doodles";
import { ctas } from "@/content/navigation";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden px-5 pt-28 text-center">
      <Cloud className="pointer-events-none absolute left-[8%] top-28 w-32 text-royal/10" />
      <StarDoodle className="pointer-events-none absolute right-[12%] top-40 size-12 rotate-12 text-star" />
      <div>
        <p className="font-display text-[clamp(5rem,4rem+6vw,9rem)] font-bold leading-none text-royal">404</p>
        <h1 className="mt-4 font-display text-display-md font-bold text-ink">Oops! This page went out to play.</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">We couldn&apos;t find what you were looking for. Let&apos;s get you back to class.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="primary">Back to home</Button>
          <Button href={ctas.enquire.href} variant="secondary">{ctas.enquire.label}</Button>
        </div>
      </div>
    </section>
  );
}
