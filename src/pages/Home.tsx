import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Calendar, ArrowRight, Eye, Heart } from "lucide-react";
import { HomeSkeleton } from "../components/Skeleton";
import { Badge } from "../components/ui/Badge";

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

  const formatDate = (date: string) => {
    if (!date) return "No date";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) return <HomeSkeleton />;

  return (
    <div className="page-container space-y-12">
      {/* Featured post — compact horizontal section */}
      {latestPost && (
        <section className="section-compact surface-sm">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-shrink-0 w-24 h-24 surface-sm flex items-center justify-center">
              <span className="text-faint text-[10px] uppercase tracking-wider font-medium">
                Featured
              </span>
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap gap-2">
                {latestPost.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="default">
                    {tag}
                  </Badge>
                ))}
              </div>
              <Link to={`/posts/${latestPost.slug}`} className="block">
                <h1 className="text-3xl font-serif font-semibold text-heading leading-tight mb-1">
                  {latestPost.title}
                </h1>
              </Link>
              <p className="text-body text-base leading-relaxed line-clamp-3 max-w-2xl">
                {latestPost.description || latestPost.body?.substring(0, 200) + "..."}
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
              </div>
              <Link
                to={`/posts/${latestPost.slug}`}
                className="link-sm font-semibold flex items-center gap-1.5"
              >
                Read story
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="divider"></div>

      {/* Recent stories — clean list, not cards */}
      <section className="section">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1 h-4 bg-accent"></span>
            <h2 className="text-sm font-semibold text-heading uppercase tracking-wider">
              Recent stories
            </h2>
          </div>
          <Link to="/posts" className="link-sm font-medium text-muted hover:text-accent-hover transition-colors">
            View all
            <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>

        <div className="space-y-6">
          {recentPosts.map((post) => (
            <article
              key={post.slug}
              className="surface-sm group"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-wider font-medium">
                  <Calendar size={12} />
                  {formatDate(post.pubDate || "")}
                  <span className="w-1 h-1 bg-faint rounded-full"></span>
                  {post.tags?.[0] || ""}
                </div>
                <Link to={`/posts/${post.slug}`} className="block">
                  <h3 className="text-lg font-semibold text-heading leading-snug group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-sm text-body line-clamp-2 leading-relaxed">
                  {post.description || post.body?.substring(0, 160) + "..."}
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <span className="text-xs font-medium text-muted">
                    {post.username}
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
        </div>
      </section>

      {!loading && posts.length === 0 && (
        <div className="empty-state">
          <p className="text-lg">No stories published yet.</p>
          <Link to="/admin/new" className="btn-primary">
            Create your first story
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
