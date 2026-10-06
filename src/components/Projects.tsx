import { portfolio } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-4 sm:px-6 bg-slate-50/80">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Projects</h2>
        <div className="space-y-8">
          {portfolio.projects.map((project) => (
            <article
              key={project.name}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
            >
              <h3 className="font-semibold text-slate-900 text-lg mb-3">{project.name}</h3>
              {'summary' in project && project.summary ? (
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{project.summary}</p>
              ) : null}
              <ul className="space-y-1.5 text-slate-600 text-sm list-disc list-inside">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
