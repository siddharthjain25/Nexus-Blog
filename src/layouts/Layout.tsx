import React from "react";
import Header from "../components/Header";
import ReadingProgress from "../components/ReadingProgress";
import SiteFooter from "../components/SiteFooter";
import { ToastContainer } from "../components/ui/Toast";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dynamic font-sans w-full">
      <ReadingProgress />
      <Header />
      <ToastContainer />
      <main className="min-h-[70vh]">
        <div className="page-container">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Layout;
