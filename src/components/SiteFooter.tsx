import { Rss } from "lucide-react";

const SiteFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-auto">
      <div className="page-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-8 text-sm">
          <div className="flex items-center gap-2 text-muted">
            <span>© {year} Nexus Blog.</span>
            <span className="text-faint mx-1">·</span>
            <span>Built with React, Tailwind & FastAPI.</span>
          </div>
          <div className="flex items-center gap-4 text-muted">
            <a
              href="https://github.com/siddharthjain25/Nexus-Blog"
              target="_blank"
              rel="noopener noreferrer"
              className="link link-sm"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href="https://nuxus-blog-backend.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="link link-sm"
              aria-label="Backend API"
            >
              API
            </a>
            <a
              href="/rss.xml"
              className="link link-sm"
              aria-label="RSS feed"
            >
              <Rss size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
