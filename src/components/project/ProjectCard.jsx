export default function ProjectCard({
  project,
  forceHorizontal = false,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`
      group
      relative
      cursor-pointer
      overflow-hidden
      rounded-[32px]

      border
      border-white/10

      bg-white/[0.04]

      backdrop-blur-2xl

      transition
      duration-500

      shadow-[0_0_30px_rgba(59,130,246,0.08)]

      hover:border-cyan-300/40
      hover:shadow-[0_0_80px_rgba(34,211,238,0.30)]

      ${
        forceHorizontal
        ? "aspect-video"
        : project.ratio === "square"
          ? "aspect-square"
          : project.ratio === "vertical"
            ? "aspect-[9/16]"
            : "aspect-video"
      }
      `}
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
        absolute
        inset-0
        z-0

        bg-cyan-400/10

        opacity-0

        blur-[80px]

        transition
        duration-700

        group-hover:opacity-100
        "
      />

      {/* IMAGE */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="
        relative
        z-10

        h-full
        w-full

        object-cover

        brightness-[0.70]

        transition
        duration-700

        group-hover:scale-110
        group-hover:brightness-100
        "
      />

      {/* DARK OVERLAY */}
      <div
        className="
        absolute
        inset-0
        z-20

        bg-black/45

        transition
        duration-500

        group-hover:bg-black/5
        "
      />

      {/* GRADIENT LIGHT */}
      <div
        className="
        pointer-events-none

        absolute
        inset-0
        z-30

        bg-gradient-to-br
        from-white/10
        via-transparent
        to-transparent
        "
      />

      {/* MOVING SHINE */}
      <div
        className="
        pointer-events-none

        absolute
        left-[-30%]
        top-0
        z-30

        h-full
        w-[35%]

        rotate-[25deg]

        bg-white/10

        blur-[70px]

        opacity-0

        transition
        duration-1000

        group-hover:left-[130%]
        group-hover:opacity-100
        "
      />

      {/* VIDEO PLAY BUTTON */}
      {project.type === "video" && (
        <div
          className="
          absolute
          inset-0
          z-40

          flex
          items-center
          justify-center
          "
        >
          <div
            className="
            flex
            h-20
            w-20
            items-center
            justify-center

            rounded-full

            border
            border-white/20

            bg-white/10

            text-2xl
            text-white

            backdrop-blur-xl

            shadow-[0_0_40px_rgba(255,255,255,0.25)]

            transition
            duration-300

            group-hover:scale-110
            group-hover:bg-white/20
            "
          >
            ▶
          </div>
        </div>
      )}

      {/* CONTENT */}
      <div
        className="
        absolute
        bottom-0
        left-0
        z-40

        w-full

        p-6
        "
      >
        {/* CATEGORY */}
        <p
          className="
          text-xs
          uppercase
          tracking-[0.35em]
          text-cyan-300
          "
        >
          {project.category}
        </p>

        {/* TITLE */}
        <h3
          className="
          mt-2

          text-2xl
          font-semibold
          text-white

          drop-shadow-[0_0_20px_rgba(255,255,255,0.25)]
          "
        >
          {project.title}
        </h3>

        {/* DATE */}
        <p
          className="
          mt-3
          text-sm
          text-white/60
          "
        >
          {project.date}
        </p>
      </div>

      {/* BORDER LIGHT */}
      <div
        className="
        pointer-events-none

        absolute
        inset-0
        z-50

        rounded-[32px]

        border
        border-cyan-300/0

        transition
        duration-500

        group-hover:border-cyan-300/30
        "
      />
    </div>
  );
}
