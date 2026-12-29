export default function BnLogo({ width = 38, height = 38, className = '' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon points="8,14 92,14 84,26 16,26" fill="currentColor" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18 31h26l4 5v10l-5 4.5 5 4.5v10l-4 5H18V31Zm9 8v7h10v-7H27Zm0 16v7h10v-7H27Z"
        fill="currentColor"
      />
      <path
        d="M52 31h9l12 22V31h9v39h-9L61 48v22h-9V31Z"
        fill="currentColor"
      />
      <polygon points="16,75 84,75 92,87 8,87" fill="currentColor" />
    </svg>
  )
}
