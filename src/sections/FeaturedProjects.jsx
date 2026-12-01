import { Link } from "react-router-dom";

import projects from "../data/projects";
import ProjectCard from "../components/project/ProjectCard";

export default function FeaturedProjects() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .slice(0, 6);

  return (
    <section
      id="projects"
      className="
        relative

        min-h-screen
        snap-start

        px-6
        py-24
        md:px-16
      "
    >
      {/* HEADER */}
      <div className="mb-16">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">
          Featured Works
        </p>

        <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
          Selected Projects
        </h2>
      </div>

      {/* GRID */}
      <div className="grid gap-6 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} forceHorizontal = {true} />
        ))}
      </div>

      {/* BUTTON */}
      <div className="mt-16 flex justify-center">
        <Link
          to="/gallery"
          className="
            rounded-full

            border border-cyan-300/30
            bg-cyan-400/10

            px-10 py-4

            text-white

            backdrop-blur-xl

            transition duration-300

            hover:scale-105
            hover:bg-cyan-400/20
          "
        >
          View Full Gallery →
        </Link>
      </div>
    </section>
  );
}