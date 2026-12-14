import Link from "next/link";

export default function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <p className="label">Next step</p>
        <Link href="/contact" className="cta__link">
          <span>
            Let&rsquo;s build <em>yours</em>
          </span>
          <i aria-hidden="true">→</i>
        </Link>
        <p className="cta__note">Tell us what you need. We reply with honest advice, a rough plan and a price range.</p>
      </div>
    </section>
  );
}
