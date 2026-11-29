import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Calendar, ArrowRight, Eye, User, BookOpen, Heart, Edit2 } from "lucide-react";
import { Badge } from "../components/ui/Badge";

interface UserDetails {
  username: string;
  full_name?: string;
  bio?: string;
}

const UserPosts: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { user: loggedUser } = useAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const isOwner = loggedUser?.username === username;

  useEffect(() => {
    if (!username) return;
    const fetchData = async () => {
      try {
        const [postsData, userData] = await Promise.all([
          api.getUserPosts(username),
          api.getUser(username),
        ]);
        setPosts(postsData);
        setUser(userData);
      } catch (error) {
        console.error("Failed to fetch user data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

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
      <div className="w-8 h-8 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-in fade-in duration-700 pb-20">
      <header className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600/10 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-600/20 dark:border-blue-500/20 shrink-0">
              <User size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
                Stories by <span className="text-slate-900 dark:text-slate-100">{user?.full_name || username}</span>
              </h1>
              {user?.bio && (
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 max-w-xl leading-relaxed italic">
                  {user.bio}
                </p>
              )}
              <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-4">
                {posts.length} {posts.length === 1 ? "Published Story" : "Published Stories"}
              </p>
            </div>
          </div>

          {isOwner && (
            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 surface border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-2xl font-bold text-sm transition-all shadow-sm"
            >
              <Edit2 size={16} className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
              Edit Profile
            </Link>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.length > 0 ? (
          posts.map((post) => (
            <article key={post.slug} className="surface group hover:border-blue-600/30 dark:hover:border-blue-400/30 transition-all flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <Calendar size={12} />
                    {formatDate(post.pubDate || "")}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    <Eye size={12} />
                    {post.views}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-rose-500/80">
                    <Heart size={12} className="fill-rose-500/20" />
                    {post.likes || 0}
                  </div>
                </div>

                <Link to={`/posts/${post.slug}`}>
                  <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed">
                  {post.description || post.body?.substring(0, 150) + "..."}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.slice(0, 2).map(tag => (
                    <Badge key={tag} variant="secondary" className="text-[9px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <Link to={`/posts/${post.slug}`} className="text-blue-600 dark:text-blue-400 font-bold text-sm flex items-center gap-2 group/btn">
                  Read Story
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
                {post.draft && (
                  <Badge variant="warning" className="text-[9px]">
                    Draft
                  </Badge>
                )}
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full text-center py-24 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <BookOpen size={48} className="mx-auto text-slate-500 dark:text-slate-400 mb-4" />
            <p className="text-slate-500 dark:text-slate-400 text-lg">This user hasn't published any stories yet.</p>
            <Link to="/" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-4 inline-block font-bold">
              Explore other stories
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

UserPosts.displayName = "UserPosts";

export default UserPosts;
