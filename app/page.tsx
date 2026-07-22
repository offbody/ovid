import Link from "next/link";
import { projects } from "./projects";

const heroImage =
  "https://ovid-realestates.com/wp-content/uploads/2024/04/OGGC-CLR_RND-1-1.jpg";

function Arrow() {
  return <span aria-hidden="true">&#8594;</span>;
}

export default function Home() {
  return (
    <main>
      <section className="hero" id="home" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="heroShade" />
        <header className="siteHeader">
          <Link className="wordmark" href="#home" aria-label="Ovid Real Estate home">
            OVID <span>REAL ESTATE</span>
          </Link>
          <nav className="mainNav" aria-label="Primary navigation">
            <Link href="#projects">Projects</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </nav>
          <a className="hotline" href="tel:9727" aria-label="Call hotline 9727">
            <span>Hotline</span> 9727
          </a>
        </header>

        <div className="heroContent">
          <p className="eyebrow">Bole VIP Ovid Apartments</p>
          <h1 className="heroTitle">
            <span>Live above</span>
            <span>the <em>ordinary.</em></span>
          </h1>
          <Link className="textCta" href="#projects">
            Explore residences <Arrow />
          </Link>

          <div className="heroFacts" aria-label="Project facts">
            <div><strong>100%</strong><span>Completed</span></div>
            <div><strong>3 km</strong><span>From airport</span></div>
            <div><strong>Addis Ababa</strong><span>Ethiopia</span></div>
          </div>
        </div>

        <div className="projectCounter" aria-label="Featured project one of five">
          <span>01</span><i /> <span>05</span>
        </div>
        <div className="scrollCue"><span />Scroll to discover</div>
      </section>

      <section className="intro sectionPad" id="about">
        <p className="sectionKicker">A new standard / Addis Ababa</p>
        <div className="introGrid">
          <h2>We build places that belong to the city—and to the people who call them home.</h2>
          <div className="introCopy">
            <p>
              Ovid Real Estate develops ambitious residential communities across Ethiopia,
              from considered city apartments to future-facing urban districts.
            </p>
            <p>
              Every project is shaped around enduring architecture, human comfort and
              the changing rhythm of Addis Ababa.
            </p>
            <a href="#projects" className="inlineLink">Discover our portfolio <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="projects sectionPad" id="projects">
        <div className="sectionTopline">
          <p className="sectionKicker">Selected developments</p>
          <p>Drag to explore &nbsp; &#8594;</p>
        </div>
        <div className="projectRail" aria-label="Ovid developments">
          {projects.map((project, index) => (
            <Link className="projectCard" href={`/${project.slug}`} key={project.slug}>
              <figure>
                <img src={project.image} alt={`${project.name} architectural view`} />
                <span className="projectNumber">0{index + 1}</span>
                <span className="viewProject">View project <Arrow /></span>
              </figure>
              <div className="projectMeta">
                <h3>{project.name}</h3>
                <p>{project.location}</p>
                <p>{project.units} units</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="numbers sectionPad" aria-label="Ovid in numbers">
        <p className="sectionKicker">Building the next Addis</p>
        <div className="numberGrid">
          <div><strong>05</strong><span>Signature developments</span></div>
          <div><strong>64k+</strong><span>Homes in our portfolio</span></div>
          <div><strong>01</strong><span>City we call home</span></div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contactTop">
          <p className="sectionKicker">Your next chapter</p>
          <p>Addis Ababa, Ethiopia</p>
        </div>
        <h2>Let’s find your<br /><em>place above.</em></h2>
        <div className="contactActions">
          <a className="circleCta" href="mailto:info@ovid-group.com?subject=Private viewing request">
            Book a private viewing <Arrow />
          </a>
          <div>
            <a href="tel:9727">Hotline 9727</a>
            <a href="mailto:info@ovid-group.com">info@ovid-group.com</a>
          </div>
        </div>
        <footer>
          <span>© 2026 Ovid Real Estate</span>
          <span>Djibouti Street, Addis Ababa</span>
          <Link href="/privacy-policy">Privacy</Link>
        </footer>
      </section>
    </main>
  );
}
