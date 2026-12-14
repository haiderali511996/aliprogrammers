import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pagehead wrap notfound">
      <p className="label pagehead__kicker">Error 404</p>
      <h1 className="display">
        Nothing <em>here</em>
      </h1>
      <p className="pagehead__lead">This page does not exist, or it has moved.</p>
      <Link href="/" className="btn btn--hot">
        Back to home <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
