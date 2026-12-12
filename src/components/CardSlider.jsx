import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function CardSlider({ children, label = 'Slider' }) {
  const ref = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update, children])

  const move = (dir) => {
    const el = ref.current
    const card = el?.firstElementChild
    if (!card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? 'auto' : 'smooth' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1) }
  }

  const arrow = 'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-white text-primary shadow-md transition hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-0'

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <button type="button" onClick={() => move(-1)} disabled={!canPrev} aria-label="Previous" className={`${arrow} left-1 sm:-left-3 lg:-left-5`}>
        <ChevronLeft size={22} aria-hidden="true" />
      </button>

      <div
        ref={ref}
        onScroll={update}
        onKeyDown={onKeyDown}
        tabIndex={0}
        className="-mx-1 -my-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-1 py-4 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {Children.toArray(children).map((child, i) => (
          <div
            key={i}
            className="flex w-full shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <div className="w-full">{child}</div>
          </div>
        ))}
      </div>

      <button type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Next" className={`${arrow} right-1 sm:-right-3 lg:-right-5`}>
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  )
}