import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Calendar, Eye, Heart } from "lucide-react";
import { HomeSkeleton } from "../components/Skeleton";
import { Badge } from "../components/ui/Badge";
import { PostCard } from "../components/PostCard";

interface HomeProps {
  initialPosts?: BlogPost[];
}

const Home: React.FC<HomeProps> = ({ initialPosts }) => {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts || []);
  const [loading, setLoading] = useState(!initialPosts);

  useEffect(() => {
    if (initialPosts) return;
    const fetchPosts = async () => {
      try {
        const data = await api.getPosts(false, false, 6);
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const latestPost = posts[0];
  const recentPosts = posts.slice(1, 6);

  const formatDate = (date: string | null | undefined) => {
    if (!date) return "No date";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const readingTime = (body: string | null | undefined) =>
    Math.ceil(((body || "").split(" ").length) / 200) || 1;

  if (loading) return <HomeSkeleton />;

  return (
    <div className="page-container space-y-16">
      {/* Hero section */}
      <section className="reveal section-compact">
        <div className="surface p-6 md:p-10 lg:p-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="badge badge-accent text-[10px] uppercase tracking-wider">
              Developer blog
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-heading leading-tight mb-4 tracking-tight">
            Writing about software, systems, and the craft of building things.
          </h1>
          <p className="text-lg text-muted leading-relaxed max-w-2xl mb-8">
            A collection of engineering notes, deep dives, and short-form
            reflections on tools, architecture, and shipping code.
          </p>
          {latestPost && (
            <div className="flex items-center gap-3 pt-6 border-t border-border">
              <Link
                to={`/posts/${latestPost.slug}`}
                className="link-sm font-medium text-muted hover:text-accent-hover transition-colors flex items-center gap-1.5"
              >
                Latest story →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Featured article */}
      {latestPost && (
        <section className="reveal reveal-delay-1 section">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-shrink-0 w-20 h-20 rounded-lg surface-sm flex items-center justify-center text-muted">
              <span className="badge badge-default text-[10px] uppercase tracking-wider">
                Featured
              </span>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap gap-2">
                {latestPost.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="default" className="text-[10px]">
                    {tag}
                  </Badge>
                ))}
              </div>
              <Link to={`/posts/${latestPost.slug}`} className="block">
                <h1 className="text-3xl font-serif font-semibold text-heading leading-tight mb-2">
                  {latestPost.title}
                </h1>
              </Link>
              <p className="text-body text-base leading-relaxed max-w-3xl mb-6">
                {latestPost.description || latestPost.body?.substring(0, 300) + "..."}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted border-t border-border pt-3">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {formatDate(latestPost.pubDate || "")}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={12} />
                  {latestPost.views || 0}
                </span>
                <span className="flex items-center gap-1">
                  <Heart size={12} />
                  {latestPost.likes || 0}
                </span>
                <span className="flex items-center gap-1 text-xs font-medium text-muted uppercase tracking-wider">
                  {readingTime(latestPost.body)} min read
                </span>
              </div>
              <Link
                to={`/posts/${latestPost.slug}`}
                className="link-sm font-medium text-muted hover:text-accent-hover transition-colors flex items-center gap-1.5"
              >
                Read story
                <svg className="ml-1 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="divider"></div>

      {/* Recent stories */}
      <section className="reveal reveal-delay-2 section">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="w-1 h-4 bg-accent rounded-full"></span>
            <h2 className="text-sm font-semibold text-heading uppercase tracking-wider">
              Recent stories
            </h2>
          </div>
          <Link to="/posts" className="link-sm font-medium text-muted hover:text-accent-hover transition-colors">
            Browse all
            <svg className="ml-1 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <PostCard key={post.slug} post={post} variant="compact" />
          ))}
        </div>
      </section>

      {!loading && posts.length === 0 && (
        <div className="empty-state">
          <p className="text-lg">No stories published yet.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
