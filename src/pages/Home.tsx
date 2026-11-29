import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Calendar, ArrowRight, Eye, Zap, Heart } from "lucide-react";
import { HomeSkeleton } from "../components/Skeleton";
import { Badge } from "../components/ui/Badge";
import { Avatar } from "../components/ui/Avatar";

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 sm:p-12">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent pointer-events-none" />
        <div className="relative z-10 space-y-8">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Latest Story
            </h2>
          </div>

          {latestPost && (
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/2 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {latestPost.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="primary">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Link to={`/posts/${latestPost.slug}`} className="block">
                  <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-3">
                    {latestPost.title}
                  </h1>
                </Link>

                <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 max-w-2xl">
                  {latestPost.description || latestPost.body?.substring(0, 200) + "..."}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      {formatDate(latestPost.pubDate || "")}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Eye size={14} />
                      {latestPost.views || 0}
                    </span>
                    <span className="flex items-center gap-1.5 text-rose-500/80">
                      <Heart size={14} className="fill-rose-500/20" />
                      {latestPost.likes || 0}
                    </span>
                  </div>
                  <Link to={`/posts/${latestPost.slug}`} className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm group/btn">
                    Read Full Story
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="lg:w-1/2">
                <div className="h-64 w-full rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                  <span className="text-slate-500 dark:text-slate-400 text-sm">Featured content preview</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recent Stories Section */}
      {recentPosts.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider text-xs">
                Recent Stories
              </h2>
            </div>
            <Link to="/posts" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 uppercase tracking-wider">
              View All
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <article
                key={post.slug}
                className="surface group hover:border-blue-600/30 dark:hover:border-blue-400/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <Calendar size={12} />
                    {formatDate(post.pubDate || "")}
                  </div>
                  <Link to={`/posts/${post.slug}`}>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {post.description || post.body?.substring(0, 100) + "..."}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/user/${post.username}`}
                      className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors uppercase tracking-wider"
                    >
                      <Avatar src="" fallback={post.username[0]} size="sm" />
                      <span>{post.username}</span>
                    </Link>
                    <div className="flex gap-2">
                      {post.tags.slice(0, 1).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[9px]">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Link to={`/posts/${post.slug}`} className="text-blue-600 dark:text-blue-400 hover:translate-x-1 transition-transform">
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-6 text-center">
            <Link to="/posts" className="inline-flex items-center gap-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-8 py-4 text-slate-500 dark:text-slate-400 font-bold group hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all">
              Explore All Stories
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      )}

      {!loading && posts.length === 0 && (
        <div className="text-center py-24 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-slate-500 dark:text-slate-400 text-lg">No stories published yet.</p>
          <Link to="/admin/new" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-4 inline-block font-bold">
            Create your first story
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
