import React from "react";
import Header from "../components/Header";
import ReadingProgress from "../components/ReadingProgress";
import { ToastContainer } from "../components/ui/Toast";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dynamic bg-white dark:bg-slate-950 selection:bg-blue-600/20 dark:selection:bg-blue-400/20 font-sans w-full">
      <ReadingProgress />
      <Header />
      <ToastContainer />
      <main className="min-h-[70vh]">
        <div className="page-container">
          {children}
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12 mt-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm italic">
            &copy; {new Date().getFullYear()} Nexus Blog. Built with React &
            FastAPI.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
