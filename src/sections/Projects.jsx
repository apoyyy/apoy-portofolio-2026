import Masonry from "react-masonry-css";
import { useState } from "react";

import ProjectModal from "../components/project/ProjectModal";
import ProjectCard from "../components/project/ProjectCard";

import projects from "../data/projects";

export default function Projects() {

  /* MODAL STATE */
  const [selectedProject, setSelectedProject] = useState(null);



  /* SORT BY NEWEST */
  const sortedProjects = [...projects].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );



  /* RESPONSIVE MASONRY */
  const breakpointColumnsObj = {
    default: 3,
    1100: 2,
    700: 1,
  };



  return (
    <section
    id="gallery"
    className="
    relative
    overflow-hidden
    px-6
    py-28
    md:px-16
  "
>

      {/* BACKGROUND GLOW */}
      <div
        className="
        pointer-events-none

        absolute
        left-[-200px]
        top-[100px]

        h-[420px]
        w-[420px]

        rounded-full

        bg-babyblue-400/10

        blur-[140px]
        "
      />



      <div
        className="
        pointer-events-none

        absolute
        bottom-[-150px]
        right-[-150px]

        h-[320px]
        w-[320px]

        rounded-full

        bg-babyblue-400/10

        blur-[120px]
        "
      />



      {/* MAX WIDTH CONTAINER */}
      <div className="relative z-20 mx-auto max-w-[1700px]">

        {/* HEADER */}
        <div className="mb-20">

          {/* SMALL LABEL */}
          <p
            className="
            text-sm
            uppercase

            tracking-[0.4em]

            text-babyblue-300
            "
          >
            Creative Portfolio
          </p>



          {/* TITLE */}
          <h2
            className="
            mt-5

            text-4xl
            font-semibold

            leading-tight

            text-white

            md:text-6xl
            "
          >
            Full Creative Gallery
          </h2>



          {/* DESCRIPTION */}
          <p
            className="
            mt-6

            max-w-2xl

            text-base
            leading-[2]

            text-white/55

            md:text-lg
            "
          >
            Explore a collection of visual works including photo editing,
            graphic design, content creation, cinematic compositions,
            and modern digital experiences.
          </p>

        </div>



        {/* MASONRY GRID */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex gap-6"
          columnClassName="space-y-6"
        >

          {sortedProjects.map((project) => (

            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="
              cursor-pointer

              transition
              duration-300

              hover:-translate-y-1
              "
            >

              <ProjectCard project={project} />

            </div>

          ))}

        </Masonry>

      </div>



      {/* BOTTOM FADE */}
      <div
        className="
        pointer-events-none

        absolute
        bottom-0
        left-0

        h-40
        w-full

        bg-gradient-to-t
        from-[#020617]
        to-transparent
        "
      />



      {/* MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
}