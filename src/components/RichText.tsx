import { Fragment } from 'react'
import { Link } from 'react-router-dom'

// Renders the small inline syntax used in blog content: **bold** and
// [label](href). On-site hrefs ("/...") use the router; anything else opens in
// a new tab.
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="font-bold text-[var(--ink)]">{part.slice(2, -2)}</strong>
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          const [, label, href] = link
          const cls =
            'font-semibold text-[var(--brand-text)] underline decoration-[var(--brand)]/40 underline-offset-[3px] transition-colors hover:decoration-[var(--brand)]'
          return href.startsWith('/') ? (
            <Link key={i} to={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
              {label}
            </a>
          )
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}
