import {
  BarChart3,
  BookOpen,
  Briefcase,
  CalendarCheck,
  DatabaseBackup,
  FileText,
  GalleryHorizontal,
  Home,
  Image,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Palette,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Users
} from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/BrandLogo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const menu = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { to: '/admin/portfolio', label: 'Portfolio', icon: Briefcase },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { to: '/admin/blog', label: 'Blog / Stories', icon: BookOpen },
  { to: '/admin/testimonials', label: 'Testimonials', icon: Star },
  { to: '/admin/services', label: 'Services', icon: Sparkles },
  { to: '/admin/team', label: 'Team Members', icon: Users },
  { to: '/admin/pages', label: 'Pages', icon: FileText },
  { to: '/admin/users', label: 'Users', icon: Shield },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
  { to: '/admin/seo', label: 'SEO & Analytics', icon: Search },
  { to: '/admin/appearance', label: 'Appearance', icon: Palette },
  { to: '/admin/backup', label: 'Backup', icon: DatabaseBackup }
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <BrandLogo />
        <nav>
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end}>
                <Icon size={17} />
                {item.label}
              </NavLink>
            );
          })}
          <button type="button" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </nav>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="eyebrow">Boundless Moments</p>
            <h1>Admin Panel</h1>
          </div>
          <div className="admin-profile">
            <GalleryHorizontal size={18} />
            {admin?.name || 'Admin'}
          </div>
          <NavLink to="/" className="btn btn-outline admin-view-site">
            <Home size={16} /> View Site
          </NavLink>
        </header>
        <Outlet />
      </section>
    </div>
  );
}
