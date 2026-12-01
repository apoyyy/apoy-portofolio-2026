export default function GlowButton({ children }) {
  return (
    <button
      className="
      rounded-full
      bg-blue-500
      px-8
      py-4
      font-medium
      shadow-[0_0_30px_rgba(59,130,246,.5)]
      transition
      duration-300
      hover:scale-105
      hover:bg-blue-400
      "
    >
      {children}
    </button>
  )
}