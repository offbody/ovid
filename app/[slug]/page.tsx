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
      </section>

      <section className="featureSection sectionPad">
        <div className="featureImage"><img src={project.image} alt={`${project.name} view`} /></div>
        <div className="featureCopy">
          <p className="sectionKicker">Made for everyday life</p>
          <h2>Architecture with a sense of place.</h2>
          <ul>{project.features.map((feature, i) => <li key={feature}><span>0{i + 1}</span>{feature}</li>)}</ul>
        </div>
      </section>

      <Link className="nextProject" href={`/${next.slug}`}>
        <span>Next project / 0{((index + 1) % projects.length) + 1}</span>
        <strong>{next.name}</strong>
        <i aria-hidden="true">&#8594;</i>
      </Link>
    </main>
  );
}
