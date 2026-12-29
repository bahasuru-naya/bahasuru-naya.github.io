import { tickerItems } from '../data/portfolio'

export default function TickerSection() {
  const repeated = [...tickerItems, ...tickerItems]

  return (
    <div className="ticker" aria-label="Core engineering disciplines">
      <ul className="ticker__track">
        {repeated.map((item, idx) => (
          <li
            key={`${item}-${idx}`}
            className="ticker__item"
            aria-hidden={idx >= tickerItems.length}
          >
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
