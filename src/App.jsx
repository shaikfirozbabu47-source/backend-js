import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import PageLayout from './layouts/PageLayout'
import DocsLayout from './layouts/DocsLayout'

const HomePage = lazy(() => import('./pages/HomePage'))
const TutorialsPage = lazy(() => import('./pages/TutorialsPage'))
const TutorialTrackPage = lazy(() => import('./pages/TutorialTrackPage'))
const PackagesPage = lazy(() => import('./pages/PackagesPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="mx-auto max-w-docs px-4 py-8 text-sm text-muted">Loading…</div>}>
        <Routes>
          <Route element={<RootLayout />}>
            <Route element={<PageLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="packages" element={<PackagesPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            <Route path="tutorials" element={<DocsLayout />}>
              <Route index element={<TutorialsPage />} />
              <Route path="*" element={<TutorialTrackPage />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
