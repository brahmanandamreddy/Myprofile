import { portfolio } from '../data/portfolio'

export default function Education() {
  const { education } = portfolio

  return (
    <section id="education" className="py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Education</h2>
        <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
          <h3 className="font-semibold text-slate-900">{education.degree}</h3>
          <p className="text-accent font-medium mt-1">{education.institution}</p>
          <p className="text-slate-500 text-sm mt-1">{education.year}</p>
        </div>
      </div>
    </section>
  )
}
