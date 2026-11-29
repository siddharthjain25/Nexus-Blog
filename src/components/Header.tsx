import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LogOut,
  Menu,
  X,
  BookOpen,
  User,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const Header = () => {
  const { logout, isAuthenticated, isAdmin, user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");
  const isPostsPath = location.pathname === "/posts";
  const isHomePath = location.pathname === "/";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <BookOpen size={18} />
          <span>Nexus <span className="text-muted">Blog</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`navbar-link ${isHomePath ? "active" : ""}`}
          >
            Home
          </Link>
          <Link to="/posts" className={`navbar-link ${isPostsPath ? "active" : ""}`}>
            Stories
          </Link>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/admin" className={`navbar-link ${isAdminPath ? "active" : ""}`}>
                  Dashboard
                </Link>
              )}
              <div className="flex items-center gap-6 pl-6 border-l border-border">
                <Link
                  to={`/user/${user?.username}`}
                  className={`navbar-link ${location.pathname === `/user/${user?.username}` ? "active" : ""}`}
                >
                  My Stories
                </Link>
                <Link
                  to="/profile"
                  className={`navbar-link ${location.pathname === "/profile" ? "active" : ""}`}
                >
                  <User size={14} className="mr-1.5" />
                  <span>{user?.username}</span>
                </Link>
                <button
                  onClick={logout}
                  className="btn-icon text-slate-500 hover:bg-surface-hover hover:text-body rounded-md"
                >
                  <LogOut size={14} />
                </button>
                <ThemeToggle />
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="btn-secondary hover:text-accent-hover"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden btn-icon text-muted hover:bg-surface-hover"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-200 ease-in-out
          ${isMenuOpen ? "max-h-[500px] border-t border-border pb-4 pt-4 mt-4" : "max-h-0"}
        `}
      >
        <div className="px-4 py-6 space-y-4">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2 text-sm font-medium text-muted rounded-md transition-colors ${isHomePath ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/posts"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2 text-sm font-medium text-muted rounded-md transition-colors ${isPostsPath ? "active" : ""}`}
          >
            Stories
          </Link>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-sm font-medium text-muted rounded-md transition-colors"
                >
                  Dashboard
                </Link>
              )}
              <Link
                to={`/user/${user?.username}`}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-muted rounded-md transition-colors"
              >
                My Stories
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-muted rounded-md transition-colors"
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-sm font-medium text-error hover:bg-error-bg rounded-md transition-colors"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-muted rounded-md transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

Header.displayName = "Header";

export default Header;
