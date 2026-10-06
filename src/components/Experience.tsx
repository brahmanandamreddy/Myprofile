import { portfolio } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Experience</h2>
        <div className="space-y-10">
          {portfolio.experience.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="relative pl-6 border-l-2 border-accent/30"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent" />
              <div className="flex flex-wrap items-baseline gap-2 mb-2">
                <h3 className="font-semibold text-slate-900">{job.role}</h3>
                <span className="text-slate-500">·</span>
                <span className="text-accent font-medium">{job.company}</span>
                <span className="text-slate-500 text-sm">{job.location}</span>
              </div>
              <p className="text-sm text-slate-500 mb-3">{job.period}</p>
              <ul className="space-y-1.5 text-slate-600 text-sm list-disc list-inside">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
