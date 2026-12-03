import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import { BlogPost, User } from "../types";
import { BookOpen } from "lucide-react";
import { PostCard } from "../components/PostCard";

interface UserDetails extends User {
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="skeleton w-8 h-8 rounded-full" />
      </div>
    );
  }

  return (
    <div className="page-container space-y-8 py-12">
      <header className="section-compact">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg surface-sm flex items-center justify-center text-accent border border-border">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <div>
                <h1 className="text-2xl font-serif font-semibold text-heading">
                  Stories by{" "}
                  <span className="text-body">{user?.full_name || username}</span>
                </h1>
                {user?.bio && (
                  <p className="text-muted text-sm leading-relaxed">
                    {user.bio}
                  </p>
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
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Edit profile
              </Link>
            )}
          </div>
        </div>

        <div className="divider-light"></div>
      </header>

      <section className="section">
        <div className="space-y-5">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} variant="default" />
              ))}
            </div>
          ) : (
            <div className="surface p-12 text-center">
              <BookOpen size={48} className="mx-auto text-muted mb-4" />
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
