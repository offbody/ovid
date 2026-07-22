import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="detailPage">
      <section className="detailHero" style={{ backgroundImage: `url(${project.image})` }}>
        <div className="heroShade" />
        <header className="siteHeader">
          <Link className="wordmark" href="/">OVID <span>REAL ESTATE</span></Link>
          <nav className="mainNav" aria-label="Primary navigation">
            <Link href="/#projects">Projects</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <a className="hotline" href="tel:9727"><span>Hotline</span> 9727</a>
        </header>
        <div className="detailHeading">
          <p className="eyebrow">Project 0{index + 1} / 05</p>
          <h1>{project.name}</h1>
          <p>{project.status}</p>
        </div>
        <div className="detailFacts">
          <div><span>Location</span><strong>{project.location}</strong></div>
          <div><span>Residences</span><strong>{project.units}</strong></div>
          <div><span>Completion</span><strong>{project.completion}</strong></div>
        </div>
      </section>

      <section className="detailIntro sectionPad">
        <p className="sectionKicker">The project</p>
        <h2>{project.summary}</h2>
        <div className="narrativeCopy">
          {project.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="projectStats" aria-label={`${project.name} project facts`}>
        {project.stats.map((stat, i) => (
          <div key={stat.label}><span>0{i + 1} / {stat.label}</span><strong>{stat.value}</strong></div>
        ))}
      </section>

      {project.video && (
        <section className="projectFilm">
          <video autoPlay muted loop playsInline controls preload="metadata" poster={project.image} aria-label={`${project.name} project film`}>
            <source src={project.video} type="video/mp4" />
          </video>
          <span>Project film / {project.name}</span>
        </section>
      )}

      <section className="featureSection sectionPad">
        <div className="featureImage"><img src={project.gallery[0] ?? project.image} alt={`${project.name} architectural view`} /></div>
        <div className="featureCopy">
          <p className="sectionKicker">Made for everyday life</p>
          <h2>Architecture with a sense of place.</h2>
          <ul>{project.features.map((feature, i) => <li key={feature}><span>{String(i + 1).padStart(2, "0")}</span>{feature}</li>)}</ul>
        </div>
      </section>

      <section className="projectGallery sectionPad">
        <div className="sectionTopline darkLine">
          <p className="sectionKicker">Spaces & perspectives</p>
          <p>{String(project.gallery.length).padStart(2, "0")} images</p>
        </div>
        <div className="galleryGrid">
          {project.gallery.map((image, i) => (
            <figure key={`${project.slug}-${i}`}>
              <img src={image} alt={`${project.name} ${i === 0 ? "residence" : `view ${i + 1}`}`} />
              <figcaption>0{i + 1} / {i === 0 ? "Architecture" : i === 1 ? "Residence" : "Detail"}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="livingSection sectionPad">
        <div className="livingIntro">
          <p className="sectionKicker">Ways to live</p>
          <h2>Homes shaped around the life inside them.</h2>
        </div>
        <div className="homeTypes">
          {project.homeTypes.map((home, i) => (
            <article key={home.name}>
              <span>0{i + 1}</span>
              <h3>{home.name}</h3>
              <p>{home.detail}</p>
              <a href={`mailto:info@ovid-group.com?subject=${encodeURIComponent(`${project.name} — ${home.name}`)}`}>Enquire &#8594;</a>
            </article>
          ))}
        </div>
      </section>

      <section className="amenitySection sectionPad">
        <p className="sectionKicker">Life beyond your front door</p>
        <div className="amenityGrid">
          {project.amenities.map((amenity, i) => <div key={amenity}><span>{String(i + 1).padStart(2, "0")}</span><strong>{amenity}</strong></div>)}
        </div>
      </section>

      <section className="viewingCta sectionPad">
        <p className="sectionKicker">Private appointments</p>
        <h2>Experience<br /><em>{project.name}.</em></h2>
        <a href={`mailto:info@ovid-group.com?subject=${encodeURIComponent(`Viewing request — ${project.name}`)}`}>Book a private viewing <span>&#8594;</span></a>
      </section>

      <Link className="nextProject" href={`/${next.slug}`}>
        <span>Next project / 0{((index + 1) % projects.length) + 1}</span>
        <strong>{next.name}</strong>
        <i aria-hidden="true">&#8594;</i>
      </Link>
    </main>
  );
}
