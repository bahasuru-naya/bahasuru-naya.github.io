import { useEffect, useRef } from 'react'
import './GridMotion.css'

export default function GridMotion({
  items = [],
  rows = 4,
  aspectRatio = 1.33,
  gap = 16,
  radius = 14,
  angle = -12,
  tilt = 0,
  speed = 24,
  direction = 'alternate',
  parallax = 0.5,
  spotlight = 0.6,
  dim = 0.35,
  fade = 0.5,
  grayscale = false,
  active = true,
}) {
  const gridRef = useRef(null)
  const safeRows = Math.max(1, Math.round(rows))
  const cards = items.length ? items : []
  const repeatedCards = [...cards, ...cards]

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return undefined

    const updateSize = () => {
      const tileHeight = (grid.clientHeight + gap * (safeRows - 1)) / safeRows
      grid.style.setProperty('--grid-tile-height', `${tileHeight}px`)
      grid.style.setProperty('--grid-tile-width', `${tileHeight * aspectRatio}px`)
      grid.style.setProperty('--grid-fade-edge', `${100 - Math.min(1, Math.max(0, fade)) * 28}%`)
    }

    const onPointerMove = (event) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const bounds = grid.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width
      const y = (event.clientY - bounds.top) / bounds.height
      grid.style.setProperty('--grid-pointer-x', `${x * 100}%`)
      grid.style.setProperty('--grid-pointer-y', `${y * 100}%`)
      grid.style.setProperty('--grid-parallax-x', `${(0.5 - x) * parallax * 24}px`)
      grid.style.setProperty('--grid-parallax-y', `${(0.5 - y) * parallax * 18}px`)
    }

    const onPointerLeave = () => {
      grid.style.setProperty('--grid-pointer-x', '50%')
      grid.style.setProperty('--grid-pointer-y', '50%')
      grid.style.setProperty('--grid-parallax-x', '0px')
      grid.style.setProperty('--grid-parallax-y', '0px')
    }

    const resizeObserver = new ResizeObserver(updateSize)
    resizeObserver.observe(grid)
    grid.addEventListener('pointermove', onPointerMove)
    grid.addEventListener('pointerleave', onPointerLeave)
    updateSize()

    return () => {
      resizeObserver.disconnect()
      grid.removeEventListener('pointermove', onPointerMove)
      grid.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [aspectRatio, fade, gap, parallax, safeRows])

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return undefined

    let inView = false
    const sync = () => {
      grid.dataset.visible = String(inView && active)
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    observer.observe(grid)
    sync()

    return () => observer.disconnect()
  }, [active])

  const style = {
    '--grid-rows': safeRows,
    '--grid-gap': `${gap}px`,
    '--grid-radius': `${radius}px`,
    '--grid-angle': `${angle}deg`,
    '--grid-tilt': `${tilt}deg`,
    '--grid-speed': `${Math.max(1, speed)}s`,
    '--grid-spotlight': Math.min(1, Math.max(0, spotlight)),
    '--grid-dim': Math.min(1, Math.max(0, dim)),
    filter: grayscale ? 'grayscale(1)' : undefined,
  }

  return (
    <div ref={gridRef} className="grid-motion" style={style} aria-hidden="true">
      <div className="grid-motion__field">
        {Array.from({ length: safeRows }, (_, row) => {
          const reverse = direction === 'alternate' ? row % 2 === 1 : direction === 'backward'
          return (
            <div
              key={row}
              className={`grid-motion__lane${reverse ? ' grid-motion__lane--reverse' : ''}`}
            >
              <div className="grid-motion__track">
                {repeatedCards.map((item, index) => (
                  <div className="grid-motion__tile" key={`${row}-${index}`}>
                    {typeof item === 'string' ? (
                      <img
                        src={item}
                        alt=""
                        draggable="false"
                        loading="eager"
                        decoding="async"
                        style={{
                          objectPosition: `${cards.length > 1 ? ((index % cards.length) / (cards.length - 1)) * 100 : 50}% 50%`,
                        }}
                      />
                    ) : (
                      item
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <div className="grid-motion__shade" />
      <div className="grid-motion__light" />
    </div>
  )
}
