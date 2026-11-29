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
      <div className="skeleton w-8 h-8 rounded-full" />
    </div>
  );

  return (
    <div className="page-container space-y-8 py-12">
      <header className="section-compact">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-lg surface-sm flex items-center justify-center text-accent border border-border">
            <User size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-serif font-semibold text-heading">
              Stories by <span className="text-body">{user?.full_name || username}</span>
            </h1>
            {user?.bio && (
              <p className="text-muted text-sm mt-1 leading-relaxed">{user.bio}</p>
            )}
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mt-3">
              {posts.length} {posts.length === 1 ? "story" : "stories"}
            </p>
          </div>
        </div>

        {isOwner && (
          <Link
            to="/profile"
            className="btn btn-sm btn-ghost flex items-center gap-1.5"
          >
            <Edit2 size={16} /> Edit profile
          </Link>
        )}
      </header>

      <div className="divider"></div>

      <section className="section">
        <div className="space-y-5">
          {posts.length > 0 ? (
            posts.map((post) => (
              <article key={post.slug} className="surface-sm">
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
                  <div className="flex items-center gap-4 pt-2 border-t border-border">
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <Eye size={12} />
                      {post.views}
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
                    {post.draft && (
                      <Badge variant="default" className="text-[10px]">
                        Draft
                      </Badge>
                    )}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <BookOpen size={32} className="mx-auto text-faint mb-4" />
              <p className="text-lg">This user hasn't published any stories yet.</p>
              <Link to="/" className="link-sm font-medium">
                Explore other stories
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

UserPosts.displayName = "UserPosts";

export default UserPosts;
