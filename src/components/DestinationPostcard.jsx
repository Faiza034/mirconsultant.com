import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

// Flag codes (ISO 3166-1 alpha-2) for the stamp. Add a line when you add a new destination,
// or put `flag: 'xx'` directly in the destination's data.
const FLAG_CODES = {
  germany: 'de', cyprus: 'cy', 'united-kingdom': 'gb', uk: 'gb', italy: 'it',
  hungary: 'hu', ireland: 'ie', romania: 'ro', lithuania: 'lt', france: 'fr',
  sweden: 'se', usa: 'us', turkey: 'tr', portugal: 'pt', spain: 'es', europe: 'eu', australia: 'au', canada: 'ca', austria: 'at', belgium: 'be', denmark: 'dk', finland: 'fi',
}

// Simple stylised skylines (not real landmarks). They rotate by position so the grid does not repeat.
const SKYLINES = [
  {
    b: [[8, 112, 26, 40], [38, 92, 22, 60], [64, 120, 30, 32], [150, 100, 18, 52], [172, 60, 14, 92], [190, 104, 26, 48], [220, 86, 22, 66], [246, 118, 30, 34], [280, 96, 30, 56]],
    extra: (
      <>
        <path d="M102 152v-38a22 22 0 0 1 44 0v38z" />
        <rect x="123" y="78" width="2" height="14" />
        <polygon points="38,92 49,74 60,92" />
        <polygon points="172,60 179,36 186,60" />
      </>
    ),
  },
  {
    b: [[6, 124, 28, 28], [38, 100, 20, 52], [62, 84, 24, 68], [90, 116, 26, 36], [196, 92, 22, 60], [222, 110, 28, 42], [254, 70, 18, 82], [276, 104, 34, 48]],
    extra: (
      <>
        <path d="M116 152Q156 70 196 152" fill="none" stroke="currentColor" strokeWidth="5" />
        <rect x="154" y="96" width="3" height="56" />
        <polygon points="254,70 263,46 272,70" />
        <polygon points="62,84 74,62 86,84" />
      </>
    ),
  },
  {
    b: [[10, 80, 16, 72], [30, 56, 18, 96], [52, 98, 24, 54], [80, 70, 20, 82], [104, 110, 30, 42], [140, 40, 14, 112], [158, 90, 26, 62], [188, 64, 20, 88], [212, 104, 28, 48], [244, 84, 22, 68], [270, 118, 40, 34]],
    extra: <rect x="146" y="24" width="2" height="16" />,
  },
]

function Skyline({ variant }) {
  const { b, extra } = SKYLINES[variant % SKYLINES.length]
  return (
    <svg viewBox="0 0 320 170" className="absolute inset-x-0 bottom-0 w-full text-primary" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <g fill="currentColor">
        <rect x="0" y="152" width="320" height="18" />
        {b.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} />)}
        {extra}
      </g>
      <g className="fill-ivory" opacity="0.85">
        {b.flatMap(([x, y, w, h]) => {
          if (w < 18 || h < 36) return []
          const cols = Math.floor((w - 6) / 8)
          const rows = Math.floor((h - 12) / 12)
          const out = []
          for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push(<rect key={`${x}-${y}-${r}-${c}`} x={x + 4 + c * 8} y={y + 8 + r * 12} width="3" height="5" />)
          return out
        })}
      </g>
      <g stroke="#C9A45C" strokeWidth="2" strokeLinecap="round">
        <line x1="20" y1="160" x2="120" y2="160" />
        <line x1="150" y1="164" x2="300" y2="164" />
      </g>
      <g fill="none" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round">
        <path d="M232 30q5-6 10 0q5-6 10 0" />
        <path d="M262 46q4-5 8 0q4-5 8 0" />
      </g>
    </svg>
  )
}

function Stamp({ code, name }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="absolute left-3 top-3 z-10 w-20 -rotate-3 border-2 border-dotted border-primary/50 bg-white p-1 shadow-sm sm:w-24">
      {code && !failed ? (
        <img
          src={`https://flagcdn.com/w160/${code}.png`}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="block h-auto w-full"
        />
      ) : (
        <span className="flex aspect-3/2 items-center justify-center bg-primary font-display text-lg text-gold">{name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  )
}

export default function DestinationPostcard({ d, index = 0, delay = 0 }) {
  const code = d.flag || FLAG_CODES[d.slug]
  const highlights = d.highlights || d.opportunities?.slice(0, 3) || [d.short].filter(Boolean)

  return (
    <Reveal delay={delay}>
      <Link to={`/destinations/${d.slug}`} className="group block text-center" aria-label={`Study in ${d.name}`}>
        {/* airmail-style border */}
        <div
          className="rounded-2xl p-1.5 shadow-md transition-shadow group-hover:shadow-xl"
          style={{ background: 'repeating-linear-gradient(135deg, #C9A45C 0 10px, #0E4025 10px 20px)' }}
        >
          <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-white">
            <Stamp code={code} name={d.name} />
            <Skyline variant={index} />

            {/* facts panel on hover / keyboard focus */}
            <div className="absolute inset-0 z-20 flex translate-y-full flex-col justify-end bg-primary/95 p-5 text-left text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">
              <p className="font-display text-2xl text-gold">{d.name}</p>
              <div className="mt-2 h-0.5 w-10 bg-gold" />
              <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                Explore {d.name} <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
        <h2 className="mt-4 font-sans text-lg font-medium text-primary">{d.name}</h2>
      </Link>
    </Reveal>
  )
}