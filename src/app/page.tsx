import Link from "next/link";
import Cta from "@/components/Cta";
import FlowField from "@/components/FlowField";
import ServiceRows from "@/components/ServiceRows";
import WorkList from "@/components/WorkList";
import { marquee, principles, process } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <p className="label hero__kicker">
          <span className="dot" /> Software studio — open for new projects
        </p>
        <h1 className="hero__title">
          <span className="line">
            <span>
              Software, <em>made</em>
            </span>
          </span>
          <span className="line">
            <span>
              to be used<b>.</b>
            </span>
          </span>
        </h1>

        <div className="hero__grid">
          <div className="hero__copy">
            <p>
              We design and build websites, web applications and mobile apps for businesses that want
              software their customers and staff actually enjoy using.
            </p>
            <div className="hero__actions">
              <Link href="/contact" className="btn btn--hot">
                Start a project <span aria-hidden="true">→</span>
              </Link>
              <Link href="/work" className="link">
                See our work
              </Link>
            </div>
          </div>
          <figure className="hero__panel">
            <FlowField />
            <figcaption>
              <span>Fig. 01</span>
              <span>Move your cursor</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k}>
              {marquee.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="intro wrap">
        <p className="label" data-reveal>
          Who we are
        </p>
        <p className="intro__text" data-reveal>
          A small team of programmers and designers. We take a business problem, turn it into a clear
          plan, and build the <em>whole thing</em> — design, code, launch and care — under one roof.
        </p>
      </section>

      <section className="section wrap" id="services">
        <header className="section__head" data-reveal>
          <p className="label">(01) Services</p>
          <h2 className="display">
            What we <em>do</em>
          </h2>
          <Link href="/services" className="link">
            All services
          </Link>
        </header>
        <ServiceRows />
      </section>

      <section className="section section--ink" id="work">
        <div className="wrap">
          <header className="section__head" data-reveal>
            <p className="label">(02) Selected work</p>
            <h2 className="display">
              Recent <em>projects</em>
            </h2>
            <Link href="/work" className="link">
              All work
            </Link>
          </header>
          <WorkList />
        </div>
      </section>

      <section className="section wrap" id="process">
        <header className="section__head" data-reveal>
          <p className="label">(03) Process</p>
          <h2 className="display">
            How it <em>goes</em>
          </h2>
        </header>
        <ol className="steps">
          {process.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="steps__no">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section--tint">
        <div className="wrap principles">
          <p className="label" data-reveal>
            (04) What you can expect
          </p>
          <ul>
            {principles.map((p) => (
              <li key={p.title} data-reveal>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
