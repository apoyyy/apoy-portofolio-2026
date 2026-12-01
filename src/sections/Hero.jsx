import GlowButton from "../components/ui/GlowButton";
import BlurOrb from "../components/ui/BlurOrb";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative

        flex
        min-h-screen
        items-center


        px-6
        py-24
        md:px-16

        /* 🔥 scroll snap support */
        snap-start
      "
    >
      {/* BACKGROUND GLOW */}
      <BlurOrb
        className="
          right-[-120px]
          top-[120px]

          h-[900px]
          w-[1200px]

          bg-blue-500/50
        "
      />

      {/* MAIN CONTAINER */}
      <div
        className="
          relative
          z-20

          grid
          w-full
          max-w-7xl

          grid-cols-1
          items-center
          gap-20

          md:grid-cols-2
        "
      >
        {/* LEFT CONTENT */}
        <div>
          {/* SMALL LABEL */}
          <p
            className="
              mb-5

              text-sm
              uppercase

              tracking-[0.45em]

              text-blue-300
            "
          >
            Personal Portfolio
          </p>

          {/* TITLE */}
          <div className="relative">
            {/* TITLE GLOW */}
            <BlurOrb
              className="
                left-10
                top-10

                h-[220px]
                w-[220px]

                bg-blue-500/50
              "
            />

            {/* SVG TITLE */}
            <img
              src="/images/title.svg"
              alt="Portfolio"
              className="
                relative
                z-20

                w-[300px]

                drop-shadow-[0_0_50px_rgba(34,21,238,0.45)]

                md:w-[520px]
              "
            />
          </div>

          {/* DESCRIPTION */}
          <p
            className="
              mt-12

              max-w-2xl

              text-base
              leading-[2]

              text-white/65

              md:text-lg
            "
          >
            Hello! I'm{" "}
            <span className="font-medium text-blue-300">
              Khalifah Ayu Anjani (Apoyy)
            </span>
            , an Informatics and Computer Engineering Education student at
            Universitas Sebelas Maret who is passionate about digital
            creativity, graphic design, and modern web development.
          </p>

          {/* BUTTON */}
          <div className="mt-10 flex flex-wrap gap-5">
            {/* PRIMARY BUTTON */}
            <GlowButton>Explore Work</GlowButton>

            {/* SECONDARY BUTTON */}
            <button
              className="
                rounded-full

                border border-white/10

                bg-white/[0.04]

                px-8
                py-4

                text-white/80

                backdrop-blur-xl

                transition-all
                duration-300

                hover:scale-105
                hover:border-blue-300/30
                hover:bg-blue-300/10
                hover:text-blue-200
                hover:shadow-[0_0_30px_rgba(34,21,238,0.18)]
              "
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="
            relative
            flex
            items-center
            justify-center
          "
        >
          {/* IMAGE WRAPPER */}
          <div
            className="
              relative
              inline-block
            "
          >
            {/* OUTER GLOW */}
            <BlurOrb
              className="
                absolute
                inset-0

                scale-90

                rounded-full

                bg-blue-400/20
                blur-[90px]
              "
            />

            {/* MAIN RING */}
            <div
              className="
                absolute
                inset-0

                scale-100

                rounded-full

                border
                border-blue-300/20
              "
            />

            {/* SECOND RING */}
            <div
              className="
                absolute
                inset-0

                scale-100

                rounded-full

                border
                border-white/5
              "
            />

            {/* INNER GLOW */}
            <BlurOrb
              className="
                absolute
                inset-0

                scale-125

                rounded-full

                bg-blue-300/10
                blur-[90px]
              "
            />

            {/* PROFILE IMAGE */}
            <img
              src="/images/me.png"
              alt="Profile"
              className="
                relative
                z-10

                h-[520px]
                w-auto

                object-contain

                drop-shadow-[0_0_80px_rgba(34,21,238,0.35)]

                transition
                duration-500

                hover:scale-105

                md:h-[560px]
              "
            />
          </div>
        </div>
      </div>
    </section>
  );
}
