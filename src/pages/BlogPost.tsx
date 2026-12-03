import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { Reveal } from '../components/Reveal'
import { CTASection } from '../components/CTASection'
import { RichText } from '../components/RichText'
import { NotFound } from './NotFound'
import { getPost, formatDate, type BlogPost as Post } from '../content/blog'

const SITE_URL = 'https://www.megacloudworks.com'

/** Article + FAQ structured data, added while the post is open and removed on leave. */
function useStructuredData(post: Post | undefined) {
  useEffect(() => {
    if (!post) return
    const url = `${SITE_URL}/blog/${post.slug}`
    const data = [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.description,
        image: `${SITE_URL}${post.cover.share}`,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'MegaCloudWorks', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'MegaCloudWorks', logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo512.png` } },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ]
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.dataset.blogLd = post.slug
    el.textContent = JSON.stringify(data)
    document.head.appendChild(el)
    return () => el.remove()
  }, [post])
}

export function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  useStructuredData(post)
  if (!post) return <NotFound />

  const headings = post.body.filter((b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2')

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <PageMeta title={post.metaTitle} description={post.description} path={`/blog/${post.slug}`} image={`${SITE_URL}${post.cover.share}`} type="article" />
      <SiteHeader />

      <header className="relative isolate overflow-hidden px-[var(--edge)] pb-10 pt-32 sm:pt-40">
        <div
          className="pointer-events-none absolute right-[8%] top-6 -z-10 size-[26rem] rounded-full opacity-[0.18] blur-[110px]"
          style={{ background: 'radial-gradient(circle, var(--brand), transparent 70%)' }}
        />
        <div className="mx-auto max-w-[72rem]">
          <Link
            to="/blog"
            className="flex w-fit items-center gap-1.5 text-sm font-semibold text-[var(--ink-soft)] no-underline transition-colors hover:text-[var(--brand-text)]"
          >
            <ArrowLeft size={15} /> All posts
          </Link>
          <p className="kicker mt-8 flex" data-n="01">
            {post.category}
          </p>
          <h1 className="mt-4 max-w-[54rem] font-sans text-[length:var(--fs-h1)] font-black leading-[1.04] tracking-[var(--tracking-tight)]">
            {post.title}
          </h1>
          <p className="mt-5 text-sm font-semibold text-[var(--ink-faint)]">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span aria-hidden="true"> · </span>
            {post.readMinutes} min read
            <span aria-hidden="true"> · </span>
            MegaCloudWorks team
          </p>
        </div>
      </header>

      <div className="px-[var(--edge)] pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-[72rem] gap-12 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <article className="min-w-0">
            {post.body.map((block, i) => {
              if (block.type === 'h2') {
                return (
                  <h2
                    key={i}
                    id={block.id}
                    className="mt-14 scroll-mt-28 font-sans text-2xl font-extrabold leading-tight tracking-tight text-[var(--ink)] sm:text-[1.9rem]"
                  >
                    {block.text}
                  </h2>
                )
              }
              if (block.type === 'h3') {
                return (
                  <h3 key={i} className="mt-10 font-sans text-xl font-extrabold leading-snug tracking-tight text-[var(--ink)] sm:text-[1.35rem]">
                    {block.text}
                  </h3>
                )
              }
              if (block.type === 'table') {
                return (
                  <div key={i} className="my-8 overflow-x-auto rounded-[var(--lift-radius)] border border-[var(--line)]">
                    <table className="w-full border-collapse text-left text-[1rem] leading-[1.6]">
                      <thead>
                        <tr>
                          {block.head.map((h) => (
                            <th key={h} scope="col" className="border-b border-[var(--line)] px-5 py-3.5 font-sans font-bold text-[var(--ink)]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((row, r) => (
                          <tr key={r} className={r < block.rows.length - 1 ? 'border-b border-[var(--line)]' : undefined}>
                            {row.map((cell, c) => (
                              <td key={c} className={c === 0 ? 'px-5 py-3.5 text-[var(--ink-soft)]' : 'px-5 py-3.5 font-semibold text-[var(--ink)]'}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              }
              if (block.type === 'figure') {
                return (
                  <Reveal key={i} className="my-10">
                    <figure className="m-0">
                      <img
                        src={block.src}
                        alt={block.alt}
                        width={1672}
                        height={941}
                        loading={i < 4 ? 'eager' : 'lazy'}
                        className="w-full rounded-[var(--lift-radius)] border border-[var(--line)] shadow-[var(--lift-shadow)]"
                      />
                      {block.caption && <figcaption className="mt-3 text-sm text-[var(--ink-faint)]">{block.caption}</figcaption>}
                    </figure>
                  </Reveal>
                )
              }
              return (
                <p key={i} className="mt-5 text-[1.075rem] leading-[1.8] text-[var(--ink-soft)]">
                  <RichText text={block.text} />
                </p>
              )
            })}

            <section aria-labelledby="faq" className="mt-16 border-t border-[var(--line)] pt-12">
              <p className="kicker" data-n="02">
                FAQ
              </p>
              <h2 id="faq" className="mt-3 scroll-mt-28 font-sans text-2xl font-extrabold tracking-tight sm:text-[1.9rem]">
                Frequently asked questions
              </h2>
              <div className="mt-6 grid gap-3">
                {post.faqs.map((f) => (
                  <details key={f.q} className="surface-lift group px-5 py-4 hover:translate-y-0">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                      <h3 className="m-0 text-base font-bold sm:text-lg">{f.q}</h3>
                      <Plus size={18} className="shrink-0 text-[var(--brand)] transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 text-[1.02rem] leading-relaxed text-[var(--ink-soft)]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-32">
              <p className="kicker" data-n="—">
                On this page
              </p>
              <ul className="mt-4 grid gap-2 border-l border-[var(--line)] pl-4 text-sm">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-[var(--ink-soft)] no-underline transition-colors hover:text-[var(--brand-text)]">
                      {h.text}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq" className="text-[var(--ink-soft)] no-underline transition-colors hover:text-[var(--brand-text)]">
                    Frequently asked questions
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </div>

      <CTASection
        eyebrow="Have an app idea?"
        title={
          <>
            Let us plan your <br /> <span className="text-white">version one.</span>
          </>
        }
        sub="A clear problem and a sense of your users is enough to start."
        ctaLabel="Talk with our team"
      />

      <SiteFooter />
    </main>
  )
}
