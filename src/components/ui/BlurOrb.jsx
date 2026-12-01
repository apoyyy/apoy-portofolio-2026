export default function BlurOrb({
  className = "",
}) {
  return (
    <div
      className={`
        absolute
        rounded-full
        blur-[140px]
        ${className}
      `}
    />
  )
}