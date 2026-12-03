import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Search, BookOpen } from "lucide-react";
import { PostCard } from "../components/PostCard";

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
    if (initialPosts) return;
    const fetchPosts = async () => {
      setCurrentPage(1);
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
    : posts.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        ) ||
        post.description
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase()),
      );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  if (loading) {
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
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-faint"
              size={16}
            />
            <input
              type="text"
              placeholder="Search by title, tag, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input input-lg pl-9"
            />
          </div>
        </header>
        <div className="flex justify-center items-center h-[60vh]">
          <div className="skeleton w-8 h-8 rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container space-y-8 pb-20">
      <header className="section header-compact">
        <h1 className="text-3xl font-serif font-semibold text-heading leading-tight mb-1">
          All stories
        </h1>
        <p className="text-muted text-sm line-clamp-2 max-w-2xl">
          Browse our complete collection of articles, deep dives, and engineering insights.
        </p>
        <div className="relative w-full max-w-lg mt-6">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-faint"
            size={16}
          />
          <input
            type="text"
            placeholder="Search by title, tag, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input input-lg pl-9"
          />
        </div>
      </header>

      <section className="section">
        <div className="space-y-5">
          {filteredPosts.length === 0 ? (
            <div className="surface p-12 text-center">
              <BookOpen size={48} className="mx-auto text-muted mb-4" />
              <h3 className="text-lg font-semibold text-heading mb-2">
                {searchQuery.trim() ? "No stories found" : "No stories yet"}
              </h3>
              <p className="text-muted text-sm mb-6">
                {searchQuery.trim()
                  ? "Try adjusting your search terms."
                  : "Be the first to publish something."}
              </p>
              {searchQuery.trim() && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="btn-sm btn-secondary"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <>
              {paginatedPosts.map((post) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  variant="default"
                />
              ))}
            </>
          )}
        </div>

        {totalPages > 1 && (
          <>
            <div className="divider-light mt-8"></div>
            <div className="flex justify-center items-center gap-3 pt-4">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="btn btn-sm btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-muted text-xs font-medium">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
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

Posts.displayName = "Posts";

export default Posts;
