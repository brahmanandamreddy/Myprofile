import { portfolio } from '../data/portfolio'

export default function Summary() {
  return (
    <section id="summary" className="py-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">About</h2>
        <p className="text-slate-600 leading-relaxed">{portfolio.summary}</p>
      </div>
    </section>
  )
}
