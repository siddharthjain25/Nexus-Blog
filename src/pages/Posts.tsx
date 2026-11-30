import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Calendar, ArrowRight, Search, Eye, Heart } from "lucide-react";

interface PostsProps {
  initialPosts?: BlogPost[];
}

const Posts: React.FC<PostsProps> = ({ initialPosts }) => {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts || []);
  const [loading, setLoading] = useState(!initialPosts);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 8;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  useEffect(() => {
    if (initialPosts) return;
    const fetchPosts = async () => {
      try {
        if (searchQuery.trim()) {
          const data = await api.searchPosts(searchQuery);
          setPosts(data);
        } else {
          const data = await api.getPosts();
          setPosts(data);
        }
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [searchQuery, initialPosts]);

  const filteredPosts = searchQuery.trim()
    ? posts
    : posts.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const formatDate = (date: string) => {
    if (!date) return "No date";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <div className="skeleton w-8 h-8 rounded-full" />
    </div>
  );

  return (
    <div className="page-container space-y-8 pb-20">
      <header className="section header-compact">
        <h1 className="text-3xl font-serif font-semibold text-heading leading-tight mb-1">
          All stories
        </h1>
        <p className="text-muted text-sm line-clamp-2">
          Browse our complete collection of articles, deep dives, and engineering insights.
        </p>

        <div className="relative w-full max-w-lg mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
          <input
            type="text"
            placeholder="Search by title, tag, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input input-lg pl-9"
          />
        </div>
      </header>

      <section>
        <div className="space-y-5">
          {paginatedPosts.length > 0 ? (
            <>
              {paginatedPosts.map((post) => (
              <article key={post.slug} className="surface-sm">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-wider font-medium">
                    <Calendar size={12} />
                    {formatDate(post.pubDate || "")}
                    <span className="w-1 h-1 bg-faint rounded-full"></span>
                    {post.tags?.[0] || ""}
                    <span className="w-1 h-1 bg-faint rounded-full"></span>
                    <Link to={`/user/${post.username}`} className="text-accent hover:text-accent-hover">
                      {post.username}
                    </Link>
                  </div>
                  <Link to={`/posts/${post.slug}`} className="block">
                    <h3 className="text-xl font-semibold text-heading leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-body line-clamp-2 leading-relaxed">
                    {post.description || post.body?.substring(0, 160) + "..."}
                  </p>
                  <div className="flex items-center gap-4 pt-2 border-t border-border">
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <Eye size={12} />
                      {post.views || 0}
                    </span>
                    <span className="flex items-center gap-1 text-xs">
                      <Heart size={12} />
                      {post.likes || 0}
                    </span>
                    <Link
                      to={`/posts/${post.slug}`}
                      className="link-sm font-medium text-muted hover:text-accent-hover transition-colors"
                    >
                      Read story
                      <ArrowRight size={14} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
            </>
          ) : (
            <div className="empty-state">
              <p className="text-lg">No posts found matching your search.</p>
              {searchQuery.trim() && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="btn-sm btn-secondary"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <>
          <div className="divider mt-8"></div>
          <div className="flex justify-center items-center gap-3 pt-4">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="btn btn-sm btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-muted text-xs font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="btn btn-sm btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Posts;
