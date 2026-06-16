import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

function Layout({ title, children }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <div className="app-layout">
      <header className="top-navbar">
        <div className="navbar-brand">
          <span className="brand-icon">UM</span>
          UserMgmt
        </div>
        <nav className="navbar-links">
          <NavLink to="/dashboard" className={navClass}>Dashboard</NavLink>
          <NavLink to="/users" className={navClass}>Users</NavLink>
          <NavLink to="/profile" className={navClass}>Profile</NavLink>
          <button type="button" className="btn-nav-logout" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>

      <div className="layout-body">
        <aside className="sidebar">
          <NavLink to="/dashboard" className={navClass}>
            <span className="sidebar-icon">📊</span>
            Dashboard
          </NavLink>
          <NavLink to="/users" className={navClass}>
            <span className="sidebar-icon">👥</span>
            Users
          </NavLink>
          <NavLink to="/profile" className={navClass}>
            <span className="sidebar-icon">👤</span>
            Profile
          </NavLink>
          <button type="button" className="sidebar-logout" onClick={handleLogout}>
            <span className="sidebar-icon">🚪</span>
            Logout
          </button>
        </aside>

        <main className="main-content">
          {title && <h1 className="page-title">{title}</h1>}
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
