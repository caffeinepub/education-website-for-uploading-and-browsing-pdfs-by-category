import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import BrandHeader from './components/BrandHeader';
import HomePage from './pages/HomePage';
import BrowseClassesPage from './pages/BrowseClassesPage';
import BrowseSubjectsPage from './pages/BrowseSubjectsPage';
import BrowseChaptersPage from './pages/BrowseChaptersPage';
import ChapterDocumentsPage from './pages/ChapterDocumentsPage';
import DocumentDetailPage from './pages/DocumentDetailPage';
import ContactPage from './pages/ContactPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminHierarchyManagementPage from './pages/admin/AdminHierarchyManagementPage';
import AdminDocumentManagementPage from './pages/admin/AdminDocumentManagementPage';
import CategoriesRedirectPage from './pages/CategoriesRedirectPage';

// Layout component with header
function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <BrandHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t bg-muted/30 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Junior PDF Hub. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'junior-pdf-hub'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

// Define routes
const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const browseClassesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse',
  component: BrowseClassesPage,
});

const browseSubjectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse/$classId',
  component: BrowseSubjectsPage,
});

const browseChaptersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse/$classId/$subjectId',
  component: BrowseChaptersPage,
});

const chapterDocumentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse/$classId/$subjectId/$chapterId',
  component: ChapterDocumentsPage,
});

const documentDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/document/$documentId',
  component: DocumentDetailPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminDashboardPage,
});

const adminHierarchyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/hierarchy',
  component: AdminHierarchyManagementPage,
});

const adminDocumentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/documents',
  component: AdminDocumentManagementPage,
});

// Legacy redirect routes
const categoriesRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/categories',
  component: CategoriesRedirectPage,
});

const categoryDetailRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/categories/$categoryName',
  component: CategoriesRedirectPage,
});

const pdfDetailRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pdf/$categoryName/$pdfTitle',
  component: CategoriesRedirectPage,
});

const uploadRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/upload',
  component: CategoriesRedirectPage,
});

const manageCategoriesRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/manage-categories',
  component: CategoriesRedirectPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  browseClassesRoute,
  browseSubjectsRoute,
  browseChaptersRoute,
  chapterDocumentsRoute,
  documentDetailRoute,
  contactRoute,
  adminDashboardRoute,
  adminHierarchyRoute,
  adminDocumentsRoute,
  categoriesRedirectRoute,
  categoryDetailRedirectRoute,
  pdfDetailRedirectRoute,
  uploadRedirectRoute,
  manageCategoriesRedirectRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
