export default function ArrowUpRight({ size = 14, className = '' }) {
  return (
    <svg
      className={`ui-arrow${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 13 13 5M7 5h6v6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
