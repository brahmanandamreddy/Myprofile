import { portfolio } from '../data/portfolio'

export default function Hero() {
  const { hero } = portfolio

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-accent font-medium text-sm uppercase tracking-wider mb-2">
          {hero.title}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
          {hero.name}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{hero.location}</p>
        <p className="mt-2 text-slate-500">{hero.tagline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-accent text-white font-medium hover:bg-accent-dark transition-colors"
          >
            Get in touch
          </a>
          <a
            href={hero.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:border-accent hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
