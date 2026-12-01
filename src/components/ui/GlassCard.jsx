export default function GlassCard({ children, className = "" }) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-2xl
        shadow-[0_0_40px_rgba(59,130,246,0.12)]
        ${className}
      `}
    >
      {/* LIGHT OVERLAY */}
      <div
        className="
        pointer-events-none
        absolute
        inset-0
        bg-gradient-to-br
        from-white/10
        to-transparent
        "
      />

      {children}
    </div>
  )
}