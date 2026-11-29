import React from "react";
import Header from "../components/Header";
import ReadingProgress from "../components/ReadingProgress";
import { ToastContainer } from "../components/ui/Toast";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dynamic bg-body selection:bg-primary/20 font-sans w-full">
      <ReadingProgress />
      <Header />
      <ToastContainer />
      <main className="min-h-[70vh]">
        <div className="page-container">
          {children}
        </div>
      </main>

      <footer className="border-t border-border py-12 mt-20 bg-body">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted text-sm italic">
            &copy; {new Date().getFullYear()} Nexus Blog. Built with React &
            FastAPI.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
