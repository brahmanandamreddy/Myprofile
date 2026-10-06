import { portfolio } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-4 sm:px-6 bg-slate-50/80">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Skills</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {portfolio.skillGroups.map((group) => (
            <div key={group.title} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <h3 className="font-semibold text-accent mb-3">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
