import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LogOut,
  Menu,
  X,
  BookOpen,
  LogIn,
  User,
} from "lucide-react";
import { useTheme } from "../lib/theme";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "../utils/cn";

const Header = () => {
  const { logout, isAuthenticated, isAdmin, isAuthor, user } = useAuth();
  const { theme, resolvedTheme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");
  const isPostsPath = location.pathname === "/posts";
  const isHomePath = location.pathname === "/";

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-body/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight"
          >
            <div className="bg-primary p-1.5 rounded-xl text-white">
              <BookOpen size={20} />
            </div>
            <span>Nexus <span className="text-text-secondary">Blog</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${isHomePath ? "text-primary" : "text-muted hover:text-primary"}`}
            >
              Home
            </Link>
            <Link
              to="/posts"
              className={`text-sm font-medium transition-colors ${isPostsPath ? "text-primary" : "text-muted hover:text-primary"}`}
            >
              Stories
            </Link>
            {isAuthenticated ? (
              <>
                {(isAdmin || isAuthor) && (
                  <Link
                    to="/admin"
                    className={`text-sm font-medium transition-colors ${isAdminPath ? "text-primary" : "text-muted hover:text-primary"}`}
                  >
                    Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-6 pl-6 border-l border-border">
                  <Link
                    to={`/user/${user?.username}`}
                    className={`text-sm font-medium transition-colors ${location.pathname === `/user/${user?.username}` ? "text-primary" : "text-muted hover:text-primary"}`}
                  >
                    My Stories
                  </Link>
                  <Link
                    to="/profile"
                    className={`text-sm font-medium transition-colors ${location.pathname === "/profile" ? "text-primary" : "text-muted hover:text-primary"}`}
                  >
                    <User size={14} className="mr-1.5" />
                    <span>{user?.username}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 text-muted hover:text-error transition-colors text-sm font-medium"
                  >
                    <LogOut size={14} />
                  </button>
                  <ThemeToggle />
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 text-muted hover:text-white transition-colors text-sm font-medium"
              >
                <LogIn size={14} />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2.5 text-muted hover:bg-active rounded-lg"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          isMenuOpen
            ? "max-h-[500px] border-b border-border bg-body pb-4"
            : "max-h-0",
        )}
      >
        <div className="px-4 py-6 space-y-4">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2 ${isHomePath ? "text-primary bg-active rounded-lg" : "text-muted hover:text-primary hover:bg-active rounded-lg"}`}
          >
            Home
          </Link>
          <Link
            to="/posts"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2 ${isPostsPath ? "text-primary bg-active rounded-lg" : "text-muted hover:text-primary hover:bg-active rounded-lg"}`}
          >
            Stories
          </Link>
          {isAuthenticated ? (
            <>
              {(isAdmin || isAuthor) && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-muted hover:text-primary hover:bg-active rounded-lg"
                >
                  Dashboard
                </Link>
              )}
              <Link
                to={`/user/${user?.username}`}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-muted hover:text-primary hover:bg-active rounded-lg"
              >
                My Stories
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-muted hover:text-primary hover:bg-active rounded-lg"
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left flex items-center gap-3 text-error px-3 py-2 text-sm font-medium hover:bg-error/10 rounded-lg transition-colors"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 text-muted hover:text-primary hover:bg-active rounded-lg"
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
