import BlurOrb from "../components/ui/BlurOrb";

export default function About() {
  const skills = [
    "UI/UX Design",
    "React",
    "Tailwind CSS",
    "Graphic Design",
    "Video Editing",
    "Content Creation",
  ];

  const tools = [
    "Figma",
    "Photoshop",
    "Illustrator",
    "Premiere Pro",
    "After Effects",
    "VS Code",
    "GitHub",
    "Lightroom",
  ];

  const stats = [
    {
      value: "25+",
      label: "Projects",
    },
    {
      value: "5+",
      label: "Certificates",
    },
    {
      value: "2+",
      label: "Years Learning",
    },
    {
      value: "∞",
      label: "Ideas Created",
    },
  ];

  return (
    <section
      id="about"
      className="
      relative
      overflow-hidden

      px-6
      py-32

      md:px-16
      "
    >
      {/* GLOW LEFT */}
      <BlurOrb
        className="
        left-[-200px]
        top-[50px]

        h-[700px]
        w-[700px]

        bg-blue-500/20
        "
      />

      {/* GLOW RIGHT */}
      <BlurOrb
        className="
        right-[-150px]
        bottom-[0]

        h-[500px]
        w-[500px]

        bg-cyan-400/20
        "
      />

      <div className="relative z-20 mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-20">
          <p
            className="
            text-sm
            uppercase

            tracking-[0.45em]

            text-cyan-300
            "
          >
            About Me
          </p>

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
            My Journey, Skills
            <br />
            & Creative Experience
          </h2>
        </div>

        {/* PROFILE CARD */}
        <div
          className="
          mb-14

          grid
          gap-10

          rounded-[40px]

          border border-white/10

          bg-white/[0.04]

          p-8

          backdrop-blur-2xl

          shadow-[0_0_60px_rgba(59,130,246,0.08)]

          md:grid-cols-[300px_1fr]
          "
        >
          {/* PHOTO */}
          <div className="flex justify-center">
            <div
              className="
              relative

              overflow-hidden

              rounded-[32px]

              border border-cyan-300/20

              shadow-[0_0_60px_rgba(34,211,238,0.15)]
              "
            >
              <img
                src="/images/profile.jpg"
                alt="profile"
                className="
                h-[320px]
                w-[280px]

                object-cover
                "
              />
            </div>
          </div>

          {/* INFO */}
          <div className="flex flex-col justify-center">
            <p
              className="
              text-sm
              uppercase

              tracking-[0.35em]

              text-cyan-300
              "
            >
              Profile Summary
            </p>

            <h3
              className="
              mt-4

              text-3xl
              font-semibold

              text-white
              "
            >
              Informatics Student &
              <br />
              Creative Designer
            </h3>

            <p
              className="
              mt-6

              max-w-3xl

              leading-[2]

              text-white/65
              "
            >
              I am an Informatics and Computer Engineering Education
              student who is passionate about UI/UX Design,
              Web Development, Graphic Design, and Digital Content
              Creation.
            </p>

            <p
              className="
              mt-4

              max-w-3xl

              leading-[2]

              text-white/55
              "
            >
              I enjoy transforming ideas into digital experiences
              that are visually appealing, functional, and impactful.
              Combining creativity with technical problem-solving
              is what drives every project I create.
            </p>
          </div>
        </div>

        {/* EDUCATION + EXPERIENCE */}
        <div
          className="
          grid
          gap-6

          md:grid-cols-2
          "
        >
          {/* EDUCATION */}
          <div
            className="
            rounded-[32px]

            border border-white/10

            bg-white/[0.04]

            p-8

            backdrop-blur-2xl
            "
          >
            <p
              className="
              text-xs
              uppercase

              tracking-[0.35em]

              text-cyan-300
              "
            >
              Education
            </p>

            <h3
              className="
              mt-5

              text-2xl

              font-semibold

              text-white
              "
            >
              Universitas Negeri Yogyakarta
            </h3>

            <p className="mt-3 text-white/65">
              Bachelor of Informatics and Computer Engineering Education
            </p>

            <p className="mt-2 text-white/40">
              2023 - Present
            </p>
          </div>

          {/* EXPERIENCE */}
          <div
            className="
            rounded-[32px]

            border border-white/10

            bg-white/[0.04]

            p-8

            backdrop-blur-2xl
            "
          >
            <p
              className="
              text-xs
              uppercase

              tracking-[0.35em]

              text-cyan-300
              "
            >
              Experience
            </p>

            <div className="mt-5 space-y-6">
              <div>
                <h4 className="font-semibold text-white">
                  UI/UX Designer
                </h4>

                <p className="mt-2 text-white/60">
                  Academic Projects & Competitions
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Graphic Designer
                </h4>

                <p className="mt-2 text-white/60">
                  Branding & Social Media Content
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Content Creator
                </h4>

                <p className="mt-2 text-white/60">
                  Digital Content Production
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SKILLS */}
        <div className="mt-16">
          <p
            className="
            mb-6

            text-xs
            uppercase

            tracking-[0.35em]

            text-cyan-300
            "
          >
            Skills
          </p>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="
                rounded-full

                border border-white/10

                bg-white/[0.04]

                px-5
                py-3

                text-white/80

                backdrop-blur-xl

                transition

                hover:border-cyan-300/30
                hover:bg-cyan-300/10
                "
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* TOOLS */}
        <div className="mt-12">
          <p
            className="
            mb-6

            text-xs
            uppercase

            tracking-[0.35em]

            text-cyan-300
            "
          >
            Tools & Software
          </p>

          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="
                rounded-full

                border border-cyan-300/15

                bg-cyan-300/5

                px-5
                py-3

                text-cyan-100
                "
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* STATS */}
        <div
          className="
          mt-20

          grid
          gap-6

          md:grid-cols-4
          "
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="
              group
              relative

              overflow-hidden

              rounded-[32px]

              border border-white/10

              bg-white/[0.04]

              p-8

              backdrop-blur-2xl

              transition
              duration-500

              hover:-translate-y-1
              hover:border-cyan-300/30
              hover:shadow-[0_0_60px_rgba(34,211,238,0.20)]
              "
            >
              <div
                className="
                absolute
                inset-0

                bg-cyan-400/10

                opacity-0

                blur-[70px]

                transition

                group-hover:opacity-100
                "
              />

              <h3
                className="
                relative
                z-10

                text-5xl
                font-semibold

                text-white
                "
              >
                {stat.value}
              </h3>

              <p
                className="
                relative
                z-10

                mt-3

                text-sm
                uppercase

                tracking-[0.25em]

                text-white/50
                "
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}