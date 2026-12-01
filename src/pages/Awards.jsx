import { Link } from 'react-router-dom'
import { Award, Trophy, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { AWARDS } from '../data/site'
import { PAGE_META } from '../data/seo'
import usePageMeta from '../hooks/usePageMeta'
import { useEffect, useState } from 'react'

// The awards the featured section turns through, in order (by title in AWARDS).
const FEATURED_TITLES = [
  'International Eminence Excellence Award 2026',
  'Real Estate Excellence Award',
  'Excellence in Real Estate',
  'Viksit Uttar Pradesh Conclave 2026 Honour',
  'Agra Police Pride Felicitation (Special Guest / Supporter Honour)',
]

export default function Awards() {
  usePageMeta(PAGE_META.awards)
  // The featured section: a slideshow of these awards, one every 3 seconds.
  const featuredAwards = FEATURED_TITLES.map(t => AWARDS.find(a => a.title === t)).filter(Boolean)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || featuredAwards.length < 2) return
    const timer = setInterval(() => setSlide(s => (s + 1) % featuredAwards.length), 3000)
    return () => clearInterval(timer)
  }, [paused, featuredAwards.length])

  const byYear = AWARDS.reduce((acc, a) => {
    acc[a.year] = acc[a.year] || []
    acc[a.year].push(a)
    return acc
  }, {})
  
  // Sort awards within each year by date (descending - newest first)
  Object.keys(byYear).forEach(year => {
    byYear[year].sort((a, b) => {
      // A month-only date ("November 2026") reads as the 1st, in every browser.
      const toDate = (s) => { const d = new Date(s); return isNaN(d) ? new Date(`1 ${s}`) : d }
      const dateA = toDate(a.date)
      const dateB = toDate(b.date)
      return dateB - dateA
    })
  })
  
  const years = Object.keys(byYear).sort((a, b) => b.localeCompare(a))

  return (
    <>
      <div className="awards-page-hero">
        <style>{`
          .awards-page-hero .hero-img {
            object-position: bottom !important;
          }
        `}</style>
        <PageHero
          title="Awards & Recognition"
          subtitle="Two decades of craft, celebrated by the industry and our customers."
          breadcrumb="Media / Awards"
          image="/images/awards/hero-awards.jpg"
        />
      </div>

      <section className="section-pad bg-page">
        <div className="container-x text-center max-w-3xl mx-auto">
          <SectionHeading
            center
            eyebrow="Honours"
            title={<>Recognition that <span className="gold-text">reflects our work</span></>}
            subtitle="Awards are not the goal — but they are the byproduct of doing the work right, every single time."
          />
        </div>
      </section>

      {featuredAwards.length > 0 && (
        <section
          className="bg-page-alt border-y border-soft py-16"
          aria-roledescription="carousel"
          aria-label="Featured awards"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
            {/* Every slide sits in the same grid cell and fades in turn, so the
                section keeps the height of its tallest slide and never jumps. */}
            <Reveal>
              <div className="grid aspect-[4/3] overflow-hidden">
                {featuredAwards.map((a, i) => (
                  <img
                    key={a.title}
                    src={a.image}
                    alt={i === slide ? a.title : ''}
                    aria-hidden={i !== slide}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={`[grid-area:1/1] w-full h-full object-cover transition-all duration-700 motion-reduce:transition-none ${i === slide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                  />
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid" aria-live={paused ? 'polite' : 'off'}>
                {featuredAwards.map((a, i) => (
                  <div
                    key={a.title}
                    aria-hidden={i !== slide}
                    className={`[grid-area:1/1] transition-all duration-700 motion-reduce:transition-none ${i === slide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
                  >
                    <p className="eyebrow">Featured Award &middot; {a.year}</p>
                    <h2 className="heading-serif text-fg text-3xl md:text-5xl mt-5">{a.title}</h2>
                    <p className="text-gold-700 dark:text-gold-500 uppercase tracking-[0.25em] text-xs mt-4">
                      {a.awardedBy}
                    </p>
                    <div className="gold-divider mx-0 my-6" />
                    <p className="text-fg-muted leading-relaxed">{a.description}</p>
                    <div className="inline-flex items-center gap-3 mt-6 px-4 py-2 border border-gold-500/30 text-gold-700 dark:text-gold-500 text-xs uppercase tracking-[0.2em]">
                      <Trophy className="w-4 h-4" />
                      {a.category}
                    </div>
                  </div>
                ))}
              </div>
              {featuredAwards.length > 1 && (
                <div className="flex items-center gap-2 mt-8">
                  {featuredAwards.map((a, i) => (
                    <button
                      key={a.title}
                      type="button"
                      onClick={() => setSlide(i)}
                      aria-label={`Show ${a.title}`}
                      aria-current={i === slide}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i === slide ? 'w-8 bg-gold-500' : 'w-3 bg-gold-500/30 hover:bg-gold-500/60'}`}
                    />
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        </section>
      )}

      <section className="section-pad bg-page">
        <div className="container-x">
          {years.map((year) => (
            <div key={year} className="mb-16 last:mb-0">
              <Reveal>
                <div className="flex items-center gap-6 mb-8">
                  <h3 className="font-serif text-5xl md:text-6xl gold-text">{year}</h3>
                  <span className="flex-1 h-px bg-gradient-to-r from-gold-500/40 to-transparent" />
                  <span className="text-fg-soft uppercase tracking-[0.25em] text-xs">
                    {byYear[year].length} {byYear[year].length === 1 ? 'recognition' : 'recognitions'}
                  </span>
                </div>
              </Reveal>
              {/* Two across on a phone as well. The card's padding, the medal
                  badge and the label tracking step down to suit half a
                  phone's width. */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
                {byYear[year].map((a, i) => (
                  <Reveal key={a.title} delay={i * 0.08}>
                    <article className="card-glass overflow-hidden h-full flex flex-col group">
                      <div className="img-zoom aspect-[16/10]">
                        <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4 sm:p-6 flex-1 flex flex-col">
                        <div className="flex items-start gap-2 sm:gap-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 border border-gold-500/40 flex items-center justify-center text-gold-700 dark:text-gold-500 flex-shrink-0">
                            <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-gold-700 dark:text-gold-500 text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.25em]">
                              {a.category}
                            </p>
                            <h4 className="font-serif text-base sm:text-lg text-fg mt-1 leading-tight group-hover:text-gold-700 dark:group-hover:text-gold-500 transition">
                              {a.title}
                            </h4>
                          </div>
                        </div>
                        <p className="text-fg-soft text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] mt-3 sm:mt-4">
                          {a.awardedBy}
                        </p>
                        <p className="text-fg-soft text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed">{a.description}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-page-alt border-t border-soft">
        <div className="container-x py-20 text-center max-w-3xl mx-auto">
          <Reveal>
            <h2 className="heading-serif text-fg text-3xl md:text-5xl">
              See the projects <span className="gold-text">behind the awards</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <Link to="/projects" className="btn-gold mt-8">
              Explore Our Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
