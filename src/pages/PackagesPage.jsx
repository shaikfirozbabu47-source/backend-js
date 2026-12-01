import { Package } from 'lucide-react'
import { CodeBlock } from '../components/docs'
import { PACKAGES_DOCS } from '../data/packages'

function PackagesPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-line pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          Packages
        </h1>
        <p className="max-w-2xl text-secondary">
          Reference documentation for core npm packages used across BackendJS
          Academy tutorials and projects.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {PACKAGES_DOCS.map((pkg) => (
          <section
            key={pkg.id}
            id={pkg.id}
            className="min-w-0 scroll-mt-20 space-y-3 rounded-lg border border-line bg-surface p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-accent" />
                <h2 className="font-mono text-base font-semibold text-primary">
                  {pkg.name}
                </h2>
              </div>
              <span className="rounded bg-accent-subtle px-2 py-0.5 text-xs font-medium text-accent-text">
                {pkg.category}
              </span>
            </div>

            <p className="text-sm font-medium text-primary">{pkg.summary}</p>
            <p className="text-sm leading-relaxed text-muted">
              {pkg.description}
            </p>

            {/* Installation command */}
            <div className="[&>div]:my-0">
              <CodeBlock
                code={pkg.installCommand}
                language="bash"
                showLineNumbers={false}
              />
            </div>

            {/* Detailed points – open by default */}
            <details className="mt-4 open">
              <summary className="cursor-pointer text-sm font-medium text-accent underline">
                Show details
              </summary>
              <ol className="list-decimal pl-5 space-y-1 text-sm text-muted">
                <li><strong>What it does:</strong> {pkg.whatItDoes}</li>
                <li><strong>Why it is needed:</strong> {pkg.whyNeeded}</li>
                <li><strong>Installation:</strong> {pkg.installation}</li>
                <li><strong>Configuration:</strong> {pkg.configuration}</li>
                <li><strong>Working example:</strong> {pkg.workingExample}</li>
                <li><strong>Common use cases:</strong> {pkg.commonUseCases}</li>
                <li><strong>Common errors:</strong> {pkg.commonErrors}</li>
                <li><strong>Security considerations:</strong> {pkg.securityConsiderations}</li>
              </ol>
            </details>
          </section>
        ))}
      </div>
    </div>
  )
}

export default PackagesPage
