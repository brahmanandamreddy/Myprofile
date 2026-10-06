import { useState } from "react";

const links = [
  { href: "#summary", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#resume-tailor", label: "Resume tailor" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <a
          href="#"
          className="font-semibold text-slate-800 hover:text-accent transition-colors"
        >
          BR
        </a>
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-slate-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
        <div
          className={`absolute top-14 left-0 right-0 bg-white border-b border-slate-200 md:static md:border-0 md:flex md:items-center md:gap-1 ${open ? "block" : "hidden"}`}
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="block px-4 py-3 md:py-2 md:px-3 text-slate-600 hover:text-accent hover:bg-slate-50 md:rounded-lg transition-colors"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
