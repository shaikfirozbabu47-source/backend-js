import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import DocsSidebar from '../components/navigation/DocsSidebar'
import TableOfContents, {
  MobileTableOfContents,
} from '../components/docs/TableOfContents'
import { useTutorialHeadings } from '../hooks/useTutorialHeadings'

function DocsLayout() {
  const contentRef = useRef(null)
  const headings = useTutorialHeadings(contentRef)

  return (
    <div className="mx-auto flex w-full max-w-docs flex-col px-4 sm:px-6 md:flex-row lg:px-8">
      <DocsSidebar />

      <main id="main-content" className="min-w-0 flex-1 py-6 md:py-8 md:pl-8 xl:px-12">
        <div ref={contentRef} className="mx-auto max-w-prose">
          <MobileTableOfContents headings={headings} />
          <Outlet />
        </div>
      </main>

      <TableOfContents headings={headings} />
    </div>
  )
}

export default DocsLayout
