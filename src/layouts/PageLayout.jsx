import { Outlet } from 'react-router-dom'

function PageLayout() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-docs px-4 py-8 sm:px-6 lg:px-8">
      <Outlet />
    </main>
  )
}

export default PageLayout
