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
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "../utils/cn";

const Header = () => {
  const { logout, isAuthenticated, isAdmin, user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");
  const isPostsPath = location.pathname === "/posts";
  const isHomePath = location.pathname === "/";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl tracking-tight"
          >
            <div className="bg-blue-600 dark:bg-blue-500 p-1.5 rounded-xl text-white">
              <BookOpen size={20} />
            </div>
            <span>Nexus <span className="text-slate-500 dark:text-slate-400">Blog</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${isHomePath ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
            >
              Home
            </Link>
            <Link
              to="/posts"
              className={`text-sm font-medium transition-colors ${isPostsPath ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
            >
              Stories
            </Link>
            {isAuthenticated ? (
              <>
                {(isAdmin) && (
                  <Link
                    to="/admin"
                    className={`text-sm font-medium transition-colors ${isAdminPath ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
                  >
                    Dashboard
                  </Link>
                )}
                <div className="flex items-center gap-6 pl-6 border-l border-slate-200 dark:border-slate-800">
                  <Link
                    to={`/user/${user?.username}`}
                    className={`text-sm font-medium transition-colors ${location.pathname === `/user/${user?.username}` ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
                  >
                    My Stories
                  </Link>
                  <Link
                    to="/profile"
                    className={`text-sm font-medium transition-colors ${location.pathname === "/profile" ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
                  >
                    <User size={14} className="mr-1.5" />
                    <span>{user?.username}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors text-sm font-medium"
                  >
                    <LogOut size={14} />
                  </button>
                  <ThemeToggle />
                </div>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-medium"
              >
                <LogIn size={14} />
                <span>Sign In</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2.5 text-slate-500 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"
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
            ? "max-h-[500px] border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 pb-4"
            : "max-h-0",
        )}
      >
        <div className="px-4 py-6 space-y-4">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2 ${isHomePath ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800/20 rounded-lg" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"}`}
          >
            Home
          </Link>
          <Link
            to="/posts"
            onClick={() => setIsMenuOpen(false)}
            className={`block px-3 py-2 ${isPostsPath ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800/20 rounded-lg" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"}`}
          >
            Stories
          </Link>
          {isAuthenticated ? (
            <>
              {(isAdmin) && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"
                >
                  Dashboard
                </Link>
              )}
              <Link
                to={`/user/${user?.username}`}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"
              >
                My Stories
              </Link>
              <Link
                to="/profile"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left flex items-center gap-3 text-red-500 dark:text-red-400 px-3 py-2 text-sm font-medium hover:bg-red-500/10 dark:hover:bg-red-900/10 rounded-lg transition-colors"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800/20 rounded-lg"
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
