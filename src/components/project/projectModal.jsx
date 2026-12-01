export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const isVideo = project.type === "video";

  return (
    <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-black/80 backdrop-blur-md
        p-4
      "
    >
      {/* BACKDROP */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* MODAL */}
      <div
        className="
          relative z-10

          w-full
          max-w-[95vw]

          max-h-[92vh]

          overflow-hidden

          rounded-[30px]

          border border-white/10

          bg-[#081120]/95

          backdrop-blur-2xl

          shadow-[0_0_80px_rgba(0,255,255,0.08)]

          flex flex-col
        "
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="
            absolute
            right-4 top-4
            z-50

            flex items-center justify-center

            h-11 w-11

            rounded-full

            bg-white/10
            text-white

            backdrop-blur-xl

            transition duration-300

            hover:bg-white/20
            hover:scale-110
          "
        >
          ✕
        </button>

        {/* MEDIA AREA */}
        <div
          className="
            flex items-center justify-center

            overflow-auto

            p-4 md:p-6
          "
        >
          {/* IMAGE */}
          {!isVideo && (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="
                w-auto
                h-auto

                max-w-full
                max-h-[72vh]

                object-contain

                rounded-2xl

                shadow-[0_0_40px_rgba(255,255,255,0.06)]
              "
            />
          )}

          {/* VIDEO */}
          {isVideo && (
            <video
              src={project.video}
              controls
              autoPlay
              loop
              muted
              className="
                w-full

                max-w-[1100px]
                max-h-[72vh]

                rounded-2xl

                object-contain

                shadow-[0_0_60px_rgba(0,255,255,0.15)]
              "
            />
          )}
        </div>

        {/* CONTENT */}
        <div
          className="
            border-t border-white/10

            p-5 md:p-6
          "
        >
          {/* CATEGORY */}
          <p
            className="
              text-xs md:text-sm

              uppercase

              tracking-[0.3em]

              text-cyan-300
            "
          >
            {project.category}
          </p>

          {/* TITLE */}
          <h2
            className="
              mt-2

              text-xl
              md:text-2xl

              font-semibold

              leading-tight

              text-white

              break-words
            "
          >
            {project.title}
          </h2>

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
      </div>
    </div>
  );
}
