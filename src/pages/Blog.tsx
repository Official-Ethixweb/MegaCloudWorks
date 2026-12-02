import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { Reveal } from '../components/Reveal'
import { CTASection } from '../components/CTASection'
import { MagneticButton } from '../components/MagneticButton'
import { BLOG_HERO, POSTS, formatDate } from '../content/blog'

export function Blog() {
  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <PageMeta
        title="Blog"
        description="Notes from the MegaCloudWorks studio on app research, design, engineering, testing and launch, written for people with an app idea."
        path="/blog"
      />
      <SiteHeader />

      {/* Hero: same centered shape as Work and What-we-do, a little shorter so
          the posts start closer to the fold */}
      <section className="relative isolate flex min-h-[72svh] flex-col items-center justify-center overflow-hidden px-[var(--edge)] pb-12 pt-36 sm:pb-14 sm:pt-44">
        <img
          src="/contact-background.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              'linear-gradient(to bottom, var(--paper) 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.1) 60%, var(--paper) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              'radial-gradient(ellipse 40% 60% at 50% 45%, var(--paper) 0%, rgba(255,255,255,0.5) 50%, transparent 82%)',
          }}
        />
        <div
          className="pointer-events-none absolute left-[8%] top-16 -z-10 size-[24rem] rounded-full opacity-[0.24] blur-[100px]"
          style={{ background: 'radial-gradient(circle, var(--brand), transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <p className="kicker justify-center" data-n="01">
            {BLOG_HERO.eyebrow}
          </p>
          <h1 className="mt-4 font-sans text-[length:var(--fs-page-h1)] font-black leading-[1.06] tracking-[var(--tracking-tight)] sm:leading-[1.02]">
            {BLOG_HERO.headlineLines[0]}
            <br />
            {BLOG_HERO.headlineLines[1]} <span className="text-[var(--brand)]">{BLOG_HERO.headlineLines[2]}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            {BLOG_HERO.sub}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton href="#posts" size="lg">
              Read the posts <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton to="/contact" size="lg" variant="edge-hover">
              Talk about your app <ArrowUpRight size={15} />
            </MagneticButton>
          </div>
        </div>
      </section>

      <section id="posts" className="scroll-mt-28 px-[var(--edge)] pb-24 pt-10 sm:pb-32">
        <div className="mx-auto max-w-[var(--container-wide)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="kicker" data-n="02">
              Latest posts
            </p>
            <span className="edge-hard rounded-full bg-white px-4 py-1.5 text-xs font-bold">
              {String(POSTS.length).padStart(2, '0')} {POSTS.length === 1 ? 'post' : 'posts'}
            </span>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post, i) => {
              // The newest post leads as a wide card: image beside the text on
              // large screens, a normal card everywhere else.
              const featured = i === 0
              return (
                <Reveal key={post.slug} delay={i * 0.06} className={featured ? 'sm:col-span-2 lg:col-span-3' : ''}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className={`surface-lift group flex h-full flex-col overflow-hidden no-underline ${featured ? 'lg:grid lg:grid-cols-[1.35fr_1fr]' : ''}`}
                  >
                    <div className={`relative overflow-hidden bg-[var(--paper-2)] ${featured ? 'aspect-[16/9] lg:aspect-auto lg:min-h-[22rem]' : 'aspect-[16/9]'}`}>
                      <img
                        src={featured ? post.cover.src : post.cover.thumb}
                        alt={post.cover.alt}
                        width={featured ? 1672 : 800}
                        height={featured ? 941 : 450}
                        loading={i < 3 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:justify-center lg:p-10' : ''}`}>
                      <p className="kicker" data-n={String(i + 1).padStart(2, '0')}>
                        {featured ? `Latest · ${post.category}` : post.category}
                      </p>
                      <h2
                        className={`mt-3 font-sans font-extrabold leading-snug tracking-tight text-[var(--ink)] ${featured ? 'text-2xl sm:text-3xl lg:text-[2.1rem] lg:leading-[1.12]' : 'text-xl sm:text-2xl'}`}
                      >
                        {post.title}
                      </h2>
                      <p className={`mt-3 leading-relaxed text-[var(--ink-soft)] ${featured ? 'text-base' : 'text-sm'}`}>{post.excerpt}</p>
                      <div className={`flex items-center justify-between gap-4 pt-6 text-xs font-semibold text-[var(--ink-faint)] ${featured ? 'mt-auto lg:mt-8' : 'mt-auto'}`}>
                        <span>
                          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                          <span aria-hidden="true"> · </span>
                          {post.readMinutes} min read
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--brand-text)]">
                          Read <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your turn"
        title={
          <>
            Got an idea worth <br /> <span className="text-white">building?</span>
          </>
        }
        sub="Bring the problem. We will help you work out version one."
        ctaLabel="Start a conversation"
      />

      <SiteFooter />
    </main>
  )
}
