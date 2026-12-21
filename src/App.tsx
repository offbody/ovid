import { useLocation } from "./router";
import { getProject, projects } from "./projects";
import HomePage from "./pages/HomePage";
import PrivacyPage from "./pages/PrivacyPage";
import ProjectPage from "./pages/ProjectPage";
import SiteMenu from "./components/SiteMenu";
import SiteMotion from "./components/SiteMotion";

function NotFound() {
  return (
    <main className="legalPage sectionPad">
      <a className="wordmark dark" href="/">OVID <span>REAL ESTATE</span></a>
      <p className="sectionKicker">404 / Not found</p>
      <h1>Page not found</h1>
      <div className="legalCopy"><a href="/">Return home <span aria-hidden="true">→</span></a></div>
    </main>
  );
}

export default function App() {
  const location = useLocation();
  const pathname = location.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
  const slug = pathname.slice(1);
  const project = getProject(slug);

  let page = <HomePage />;
  if (pathname === "/privacy-policy") page = <PrivacyPage />;
  else if (project) page = <ProjectPage project={project} index={projects.indexOf(project)} />;
  else if (pathname !== "/") page = <NotFound />;

  return (
    <>
      <SiteMotion />
      <SiteMenu />
      {page}
    </>
  );
}
