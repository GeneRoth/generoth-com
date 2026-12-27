import Link from "next/link";

export default function CtaBand({
  heading = "Talk through your program",
  text = "A short email is usually enough to see where the work is and what it will take.",
  label = "Contact me",
}: {
  heading?: string;
  text?: string;
  label?: string;
}) {
  return (
    <section className="cta-band" aria-labelledby="cta-heading">
      <h2 id="cta-heading">{heading}</h2>
      <p>{text}</p>
      <Link href="/contact" className="button">
        {label}
      </Link>
    </section>
  );
}
