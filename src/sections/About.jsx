const skills = [
  "React",
  "Vite",
  "Tailwind CSS",
  "JavaScript",
  "Python",
  "UI / UX Design",
  "Adobe Photoshop",
  "Adobe Lightroom",
  "Canva",
  "Figma",
];

const info = [
  {
    title: "Name",
    value: "Khalifah Ayu Anjani",
  },
  {
    title: "Nickname",
    value: "Apoyy",
  },
  {
    title: "University",
    value: "Universitas Sebelas Maret",
  },
  {
    title: "Major",
    value: "Informatics & Computer Engineering Education",
  },
  {
    title: "Focus",
    value: "Creative Design • Front-End Development",
  },
  {
    title: "Location",
    value: "Indonesia",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="
      relative
      overflow-hidden
      px-6
      py-28
      md:px-16
    "
    >
      {/* BACKGROUND */}
      <div
        className="
        absolute
        left-[-200px]
        top-20
        h-[450px]
        w-[450px]
        rounded-full
        bg-cyan-400/10
        blur-[160px]
      "
      />

      <div
        className="
        absolute
        right-[-150px]
        bottom-0
        h-[350px]
        w-[350px]
        rounded-full
        bg-blue-500/10
        blur-[140px]
      "
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* HEADER */}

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
          mt-4
          text-5xl
          font-semibold
          text-white
        "
        >
          Curriculum Vitae
        </h2>

        <p
          className="
          mt-6
          max-w-3xl
          leading-8
          text-white/60
        "
        >
          I am passionate about combining creativity with technology to
          create modern digital experiences. My interests include web
          development, UI design, branding, graphic design, and visual
          storytelling through digital media.
        </p>

        {/* GRID */}

        <div
          className="
          mt-20
          grid
          gap-10
          lg:grid-cols-[1fr_1.2fr]
        "
        >
          {/* PROFILE */}

          <div
            className="
            rounded-[36px]
            border
            border-white/10
            bg-white/[0.04]
            p-8
            backdrop-blur-2xl
            shadow-[0_0_40px_rgba(59,130,246,.08)]
          "
          >
            <img
              src="/images/profile.png"
              alt="Profile"
              className="
              mx-auto
              h-52
              w-52
              rounded-full
              object-cover
              border
              border-cyan-300/30
            "
            />

            <h3
              className="
              mt-8
              text-center
              text-3xl
              font-semibold
              text-white
            "
            >
              Khalifah Ayu Anjani
            </h3>

            <p
              className="
              mt-3
              text-center
              text-white/60
            "
            >
              Creative Designer & Front-End Developer
            </p>

            <div className="mt-10 space-y-5">

              {info.map((item) => (
                <div
                  key={item.title}
                  className="
                  flex
                  justify-between
                  border-b
                  border-white/5
                  pb-3
                "
                >
                  <span className="text-white/45">
                    {item.title}
                  </span>

                  <span className="text-white">
                    {item.value}
                  </span>
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT */}

          <div className="space-y-8">

            {/* ABOUT */}

            <div
              className="
              rounded-[36px]
              border
              border-white/10
              bg-white/[0.04]
              p-8
              backdrop-blur-2xl
            "
            >
              <h3
                className="
                text-2xl
                font-semibold
                text-white
              "
              >
                Profile
              </h3>

              <p
                className="
                mt-6
                leading-8
                text-white/65
              "
              >
                I enjoy creating elegant digital products with a balance
                between aesthetics and functionality. Every project is an
                opportunity to learn, innovate, and deliver meaningful
                user experiences.
              </p>
            </div>

            {/* SKILLS */}

            <div
              className="
              rounded-[36px]
              border
              border-white/10
              bg-white/[0.04]
              p-8
              backdrop-blur-2xl
            "
            >
              <h3
                className="
                text-2xl
                font-semibold
                text-white
              "
              >
                Skills & Tools
              </h3>

              <div
                className="
                mt-8
                flex
                flex-wrap
                gap-4
              "
              >
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                    rounded-full
                    border
                    border-cyan-300/20
                    bg-cyan-400/5
                    px-5
                    py-2
                    text-sm
                    text-cyan-100
                    transition
                    duration-300
                    hover:bg-cyan-400/15
                    hover:scale-105
                  "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* STATS */}

            <div
              className="
              grid
              gap-6
              sm:grid-cols-3
            "
            >
              {[
                ["40+", "Projects"],
                ["3+", "Years Learning"],
                ["100%", "Passion"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/[0.04]
                  p-8
                  text-center
                  backdrop-blur-2xl
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:border-cyan-300/30
                "
                >
                  <h2
                    className="
                    text-5xl
                    font-bold
                    text-white
                  "
                  >
                    {value}
                  </h2>

                  <p
                    className="
                    mt-3
                    text-white/55
                  "
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}