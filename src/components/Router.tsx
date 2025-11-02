import { MemberProvider } from '@/integrations'
import { createBrowserRouter, RouterProvider
import { ScrollToTop } from '@/lib/scroll-to-top'
import ErrorPage from '@/integrations/errorHandlers/ErrorPage'
import HomePage from '@/components/pages/HomePage'
import CaseStudiesPage from '@/components/pages/CaseStudiesPage'
import FAQPage from '@/components/pages/FAQPage'
import ContactPage from '@/components/pages/ContactPage'

// Layout component that includes ScrollToTop
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,



