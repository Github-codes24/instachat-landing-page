import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react'
import { CONTACT_DETAILS, LEGAL_DOCS } from '../data/legalDocs'

function renderSectionBlock(section) {
  return (
    <section key={section.heading} className="border-t border-line pt-6">
      <h2 className="text-lg sm:text-xl font-bold text-forest">{section.heading}</h2>

      {section.body && (
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
          {section.body}
        </p>
      )}

      {section.bullets && (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-muted">
          {section.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {section.orderedBullets && (
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm sm:text-base leading-relaxed text-muted">
          {section.orderedBullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )}

      {section.subsections && (
        <div className="mt-4 space-y-5">
          {section.subsections.map((sub) => (
            <div key={sub.subheading}>
              <h3 className="text-base font-semibold text-leaf">{sub.subheading}</h3>
              {sub.body && (
                <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-muted">
                  {sub.body}
                </p>
              )}
              {sub.bullets && (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm sm:text-base leading-relaxed text-muted">
                  {sub.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {section.afterBody && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
          {section.afterBody}
        </p>
      )}

      {section.hasContactTable && (
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream/80 text-forest">
              <tr>
                <th className="px-4 py-2.5 font-semibold border-b border-line w-1/3">Detail</th>
                <th className="px-4 py-2.5 font-semibold border-b border-line">Information</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-muted">
              {CONTACT_DETAILS.map(([label, value]) => (
                <tr key={label}>
                  <td className="px-4 py-2.5 font-medium text-forest align-top">{label}</td>
                  <td className="px-4 py-2.5 break-words">
                    {value.startsWith('http') ? (
                      <a
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-leaf hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default function LegalDocumentPage({ docKey, onNavigate }) {
  const doc = LEGAL_DOCS[docKey] || LEGAL_DOCS.terms

  return (
    <main className="pt-24 pb-16 bg-cream min-h-[70vh]">
      <div className="container max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Home
          </a>

          <div className="inline-flex rounded-xl border border-line bg-white p-1">
            <a
              href="/terms-of-service"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/terms-of-service')
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition ${
                docKey === 'terms'
                  ? 'bg-green-500 text-forest'
                  : 'text-muted hover:text-forest'
              }`}
            >
              <FileText size={15} />
              Terms of Service
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/privacy-policy')
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition ${
                docKey === 'privacy'
                  ? 'bg-green-500 text-forest'
                  : 'text-muted hover:text-forest'
              }`}
            >
              <ShieldCheck size={15} />
              Privacy Policy
            </a>
          </div>
        </div>

        <article className="rounded-2xl border border-line bg-white p-6 sm:p-10 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-wider text-leaf">
            {doc.eyebrow}
          </span>
          <h1 className="mt-2 text-2xl sm:text-4xl font-bold text-forest">
            {doc.title}
          </h1>

          <div className="mt-5 space-y-3 text-sm sm:text-base leading-relaxed text-muted">
            {doc.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {doc.sections.map(renderSectionBlock)}
          </div>
        </article>
      </div>
    </main>
  )
}
