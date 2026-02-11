import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../lib/data";
import { getProjectById, getProjectImages } from "../../lib/content";

type PageProps = {
  params: Promise<{ project_id: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ project_id: project.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { project_id } = await params;
  const project = getProjectById(project_id);
  if (!project) {
    return { title: "Project" };
  }
  return { title: project.title };
}

export default async function ProjectPage({ params }: PageProps) {
  const { project_id } = await params;
  const project = getProjectById(project_id);
  if (!project) {
    notFound();
  }

  const projectIndex = projects.findIndex((item) => item.id === project.id);
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null;

  const projectImages = getProjectImages(project.id);

  return (
    <>
      <style>{`
        .project-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          max-height: calc(100dvh - 80px);
          min-height: 500px;
          background: #f5f5f5;
          overflow: hidden;
        }

        .project-hero img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .project-hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.3);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        .project-hero-overlay h1 {
          font-size: 2.5rem;
          color: #fff;
          margin: 0 0 1rem 0;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .project-hero-overlay h3 {
          font-size: 1.5rem;
          color: #fff;
          margin: 0;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .project-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .project-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .project-header h2 {
          font-size: 2rem;
          margin: 0 0 1rem 0;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .project-description {
          max-width: 800px;
          margin: 0 auto 3rem;
          line-height: 1.8;
          color: #333;
          font-size: 1rem;
        }

        .project-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
          padding: 2rem 0;
          border-top: 1px solid #e0e0e0;
          border-bottom: 1px solid #e0e0e0;
        }

        .project-detail-item {
          text-align: center;
        }

        .project-detail-item h3 {
          font-size: 0.75rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #555;
          margin: 0 0 0.5rem 0;
          font-weight: 700;
        }

        .project-detail-item p {
          font-size: 1.1rem;
          color: #333;
          margin: 0;
          font-weight: 300;
        }

        .project-gallery {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-auto-rows: 300px;
          gap: 2rem;
          margin: 4rem 0;
        }

        .project-gallery img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          background: #f5f5f5;
        }

        .project-gallery img:nth-child(1) {
          grid-column: 1;
          grid-row: 1;
        }

        .project-gallery img:nth-child(2) {
          grid-column: 2;
          grid-row: 1 / 3;
        }

        .project-gallery img:nth-child(3) {
          grid-column: 1;
          grid-row: 2 / 4;
        }

        .project-gallery img:nth-child(4) {
          grid-column: 2;
          grid-row: 3 / 5;
        }

        .project-gallery img:nth-child(5) {
          grid-column: 1;
          grid-row: 4 / 6;
        }

        .project-gallery img:nth-child(6) {
          grid-column: 2;
          grid-row: 5 / 7;
        }

        .project-gallery img:nth-child(7) {
          grid-column: 1;
          grid-row: 6 / 8;
        }

        .project-gallery img:nth-child(8) {
          grid-column: 2;
          grid-row: 7 / 9;
        }

        .project-footer-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 3rem 0;
          border-top: 1px solid #e0e0e0;
          margin-top: 3rem;
        }

        .project-footer-nav a {
          color: #333;
          text-decoration: none;
          font-size: 0.9rem;
          letter-spacing: 1px;
          transition: color 0.3s;
        }

        .project-footer-nav a:hover,
        .project-footer-nav a:focus {
          color: #999;
          outline: 2px solid #844b40;
          outline-offset: 2px;
          border-radius: 2px;
        }

        .project-footer-nav .nav-center {
          text-align: center;
          flex: 1;
        }

        @media (max-width: 768px) {
          .project-hero {
            height: 40vh;
          }

          .project-hero-overlay h1 {
            font-size: 1.75rem;
          }

          .project-hero-overlay h2 {
            font-size: 1.1rem;
          }

          .project-header h2 {
            font-size: 1.5rem;
          }

          .project-content {
            padding: 2rem 1rem;
          }

          .project-gallery {
            grid-template-columns: 1fr;
          }

          .project-gallery img:nth-child(1),
          .project-gallery img:nth-child(2),
          .project-gallery img:nth-child(3),
          .project-gallery img:nth-child(4),
          .project-gallery img:nth-child(5),
          .project-gallery img:nth-child(6),
          .project-gallery img:nth-child(7),
          .project-gallery img:nth-child(8) {
            grid-column: 1;
            grid-row: auto;
          }

          .project-footer-nav {
            flex-direction: column;
            gap: 1.5rem;
          }
        }
      `}</style>

      <section className="project-hero">
        <img
          src={`/images/pages/projects/${project.id}/hero.jpg`}
          alt={`${project.title} hero image`}
        />
        <div className="project-hero-overlay">
          <h1>{project.heroHeader}</h1>
          <h3>{project.heroText}</h3>
        </div>
      </section>

      <main className="project-content">
        <section className="project-header">
          <h2>{project.bodyHeader}</h2>
        </section>

        <section className="project-description">
          {project.bodyText.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="project-details">
          <div className="project-detail-item">
            <h3>Location</h3>
            <p>{project.location}</p>
          </div>
          <div className="project-detail-item">
            <h3>Project Type</h3>
            <p>{project.projectType}</p>
          </div>
          <div className="project-detail-item">
            <h3>Built</h3>
            <p>{project.built}</p>
          </div>
          <div className="project-detail-item">
            <h3>Size</h3>
            <p>{project.size}</p>
          </div>
        </section>

        <section className="project-gallery">
          {projectImages.map((image, index) => (
            <img
              key={image}
              src={`/images/pages/projects/${project.id}/${image}`}
              alt={`${project.title} - Image ${index + 1}`}
              loading="lazy"
            />
          ))}
        </section>

        <section className="project-footer-nav">
          {previousProject ? (
            <Link
              href={`/project/${previousProject.id}`}
              aria-label={`Previous project: ${previousProject.title}`}
            >
              ← {previousProject.title}
            </Link>
          ) : (
            <span aria-disabled="true" style={{ opacity: 0.5 }}>
              ← Previous
            </span>
          )}

          {nextProject ? (
            <Link
              href={`/project/${nextProject.id}`}
              aria-label={`Next project: ${nextProject.title}`}
            >
              {nextProject.title} →
            </Link>
          ) : (
            <span aria-disabled="true" style={{ opacity: 0.5 }}>
              Next →
            </span>
          )}
        </section>
      </main>
    </>
  );
}
