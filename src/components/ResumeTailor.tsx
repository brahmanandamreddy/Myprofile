import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";
import { tailorResume, type TailorResult } from "../utils/resumeTailor";

const STORAGE_KEY = "resume-tailor-jd";

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 70
      ? "bg-emerald-100 text-emerald-800"
      : score >= 40
        ? "bg-amber-100 text-amber-800"
        : "bg-rose-100 text-rose-800";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${color}`}
    >
      {score}% match
    </span>
  );
}

function KeywordChips({
  label,
  items,
  variant,
}: {
  label: string;
  items: string[];
  variant: "match" | "miss" | "jd";
}) {
  const styles = {
    match: "bg-emerald-50 text-emerald-800 border-emerald-200",
    miss: "bg-amber-50 text-amber-800 border-amber-200",
    jd: "bg-sky-50 text-sky-800 border-sky-200",
  };

  if (items.length === 0) return null;

  return (
    <div>
      <p className="text-sm font-medium text-slate-700 mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className={`px-2.5 py-1 rounded-full text-xs border capitalize ${styles[variant]}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}

export default function ResumeTailor() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<TailorResult | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setJobDescription(saved);
  }, []);

  useEffect(() => {
    if (jobDescription) {
      localStorage.setItem(STORAGE_KEY, jobDescription);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [jobDescription]);

  function handleAnalyze() {
    setResult(tailorResume(jobDescription));
  }

  async function handleCopy(id: string, text: string) {
    await copyText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <section
      id="resume-tailor"
      className="py-16 px-4 sm:px-6 bg-white border-y border-slate-100"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <p className="text-accent font-medium text-sm uppercase tracking-wider mb-2">
            Application assistant
          </p>
          <h2 className="text-2xl font-bold text-slate-900">Resume tailor</h2>
          <p className="mt-2 text-slate-600 text-sm leading-relaxed">
            Paste a job description below. We compare it to your portfolio
            resume and suggest bullet edits that highlight matching skills. Sign
            in with Google to use this tool.
          </p>
        </div>

        {false ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
            <p className="text-slate-700 mb-4">
              Sign in to analyze job descriptions and get tailored bullet
              suggestions.
            </p>
          </div>
        ) : (
          <>
            <label
              htmlFor="jd-input"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Job description
            </label>
            <textarea
              id="jd-input"
              rows={10}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the full job posting here (requirements, responsibilities, tech stack)..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent resize-y"
            />

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!jobDescription.trim()}
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Analyze & suggest edits
              </button>
              <button
                type="button"
                onClick={() => {
                  setJobDescription("");
                  setResult(null);
                  localStorage.removeItem(STORAGE_KEY);
                }}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors"
              >
                Clear
              </button>
            </div>

            {result && (
              <div className="mt-10 space-y-8">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-slate-900">
                      Overall fit
                    </h3>
                    <ScoreBadge score={result.overallScore} />
                  </div>
                  <KeywordChips
                    label="Keywords in job posting"
                    items={result.jdKeywords}
                    variant="jd"
                  />
                  <KeywordChips
                    label="Already on your resume"
                    items={result.matchedKeywords}
                    variant="match"
                  />
                  <KeywordChips
                    label="Gaps — consider adding to resume"
                    items={result.missingKeywords}
                    variant="miss"
                  />
                </div>

                {result.missingKeywords.length > 0 && (
                  <article className="rounded-xl border border-slate-200 p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <h3 className="font-semibold text-slate-900">
                        Suggested summary tweak
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("summary", result.summarySuggestion)
                        }
                        className="text-sm text-accent hover:text-accent-dark font-medium"
                      >
                        {copiedId === "summary" ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">Original</p>
                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                      {portfolio.summary}
                    </p>
                    <p className="text-sm text-slate-500 mb-2">Suggested</p>
                    <p className="text-sm text-slate-800 leading-relaxed bg-sky-50/80 rounded-lg p-4 border border-sky-100">
                      {result.summarySuggestion}
                    </p>
                  </article>
                )}

                <div>
                  <h3 className="font-semibold text-slate-900 mb-4">
                    Experience bullet suggestions
                  </h3>
                  <div className="space-y-6">
                    {result.bulletSuggestions.map((item, index) => {
                      const id = `bullet-${index}`;
                      const hasEdit = item.suggested !== item.original;

                      return (
                        <article
                          key={id}
                          className="rounded-xl border border-slate-200 p-6 shadow-sm"
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="font-medium text-slate-900">
                              {item.role}
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="text-accent text-sm">
                              {item.company}
                            </span>
                            <ScoreBadge score={item.relevanceScore} />
                          </div>

                          <p className="text-sm text-slate-500 mb-1">
                            Original
                          </p>
                          <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                            {item.original}
                          </p>

                          {hasEdit ? (
                            <>
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                <p className="text-sm text-slate-500">
                                  Suggested
                                </p>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(id, item.suggested)}
                                  className="text-sm text-accent hover:text-accent-dark font-medium"
                                >
                                  {copiedId === id ? "Copied!" : "Copy"}
                                </button>
                              </div>
                              <p className="text-sm text-slate-800 leading-relaxed bg-sky-50/80 rounded-lg p-4 border border-sky-100">
                                {item.suggested}
                              </p>
                              {item.keywordsToAdd.length > 0 && (
                                <p className="mt-3 text-xs text-slate-500">
                                  Emphasizes:{" "}
                                  <span className="capitalize">
                                    {item.keywordsToAdd.join(", ")}
                                  </span>
                                </p>
                              )}
                            </>
                          ) : (
                            <p className="text-sm text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2 border border-emerald-100">
                              Strong match — no edit needed for this posting.
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
