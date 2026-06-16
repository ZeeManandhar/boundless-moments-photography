import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import ExperiencePage from './pages/ExperiencePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import BookShootPage from './pages/BookShootPage.jsx';
import AdminLogin from './admin/AdminLogin.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import AdminResourcePage from './admin/AdminResourcePage.jsx';
import AdminMessagesPage from './admin/AdminMessagesPage.jsx';
import AdminPlaceholderPage from './admin/AdminPlaceholderPage.jsx';
import ProtectedRoute from './admin/ProtectedRoute.jsx';
import useRevealAnimations from './services/useRevealAnimations.js';

export default function App() {
  useRevealAnimations();

  return (
    <Routes>
      <Route
        path="/admin/login"
        element={
          <PublicShell>
            <AdminLogin />
          </PublicShell>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="bookings" element={<AdminMessagesPage type="bookings" />} />
        <Route path="inquiries" element={<AdminMessagesPage type="contacts" />} />
        <Route path="portfolio" element={<AdminResourcePage resource="portfolio" />} />
        <Route path="gallery" element={<AdminResourcePage resource="gallery" />} />
        <Route path="team" element={<AdminResourcePage resource="team" />} />
        <Route path="testimonials" element={<AdminResourcePage resource="testimonials" />} />
        <Route path="services" element={<AdminResourcePage resource="services" />} />
        {[
          'blog',
          'pages',
          'users',
          'settings',
          'seo',
          'appearance',
          'backup'
        ].map((slug) => (
          <Route key={slug} path={slug} element={<AdminPlaceholderPage title={slug} />} />
        ))}
      </Route>
      <Route
        path="/*"
        element={
          <PublicShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/book-a-shoot" element={<BookShootPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PublicShell>
        }
      />
    </Routes>
  );
}

function PublicShell({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
