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
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        {/* Brand */}
        <Link to="/" className="navbar-brand" aria-label="Nexus Blog — home">
          <BookOpen size={18} />
          <span className="font-serif">Nexus</span>
          <span className="text-muted">Blog</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`navbar-link ${isHomePath ? "active" : ""}`}
            aria-current={isHomePath ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            to="/posts"
            className={`navbar-link ${isPostsPath ? "active" : ""}`}
            aria-current={isPostsPath ? "page" : undefined}
          >
            Stories
          </Link>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link
                  to="/admin"
                  className={`navbar-link ${isAdminPath ? "active" : ""}`}
                  aria-current={isAdminPath ? "page" : undefined}
                >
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
                  className="btn-icon text-muted hover:bg-surface-hover hover:text-heading rounded-md"
                  aria-label="Sign out"
                >
                  <LogOut size={14} />
                </button>
                <ThemeToggle />
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="btn-secondary"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden btn-icon text-muted hover:bg-surface-hover rounded-md"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isMenuOpen ? "max-h-[600px] border-t border-border pb-6 pt-6 mt-4" : "max-h-0"}`}
      >
        <div className="px-4 py-8 space-y-6">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2.5 text-sm font-medium text-muted rounded-md transition-colors ${isHomePath ? "active" : ""}`}
            aria-current={isHomePath ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            to="/posts"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2.5 text-sm font-medium text-muted rounded-md transition-colors ${isPostsPath ? "active" : ""}`}
            aria-current={isPostsPath ? "page" : undefined}
          >
            Stories
          </Link>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-muted rounded-md transition-colors"
                >
                  Dashboard
                </Link>
              )}
              <Link
                to={`/user/${user?.username}`}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-muted rounded-md transition-colors"
              >
                My Stories
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-muted rounded-md transition-colors"
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2.5 text-sm font-medium text-error hover:bg-error-bg rounded-md transition-colors"
              >
                <LogOut size={18} className="mr-2" />
                Sign Out
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-muted rounded-md transition-colors"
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
