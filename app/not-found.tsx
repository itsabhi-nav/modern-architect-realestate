import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero page-hero-plain on-ink">
      <div className="wrap page-hero-inner">
        <h1>This page is not on the plan.</h1>
        <p>The link may be out of date. Head back to the start.</p>
        <Link href="/" className="btn btn-signal">Back to home</Link>
      </div>
    </section>
  );
}
