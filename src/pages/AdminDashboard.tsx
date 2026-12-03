import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost, User, Comment } from "../types";
import {
  Edit,
  Trash2,
  Plus,
  Search,
  FileText,
  Eye,
  Users,
  MessageSquare,
  Shield,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/Input";
import { TableRow, TableCell } from "../components/ui/Table";

type Tab = "posts" | "users" | "comments";

const AdminDashboard: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [allComments, setAllComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("posts");
  const [searchQuery, setSearchQuery] = useState("");
  const { logout, user: currentUser, isAdmin } = useAuth();

  const [expandedPosts, setExpandedPosts] = useState<Record<string, boolean>>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === "posts") {
        const data = await api.getPosts(true, true);
        setPosts(data);
      } else if (activeTab === "users" && isAdmin) {
        const data = await api.getAllUsers();
        setUsers(data);
      } else if (activeTab === "comments" && isAdmin) {
        const data = await api.getAllComments();
        setAllComments(data);
      }
    } catch (_error: any) {
      if (_error.response?.status === 401) logout();
      console.error(`Failed to fetch ${activeTab}`, _error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleDeletePost = async (slug: string) => {
    const post = posts.find(p => p.slug === slug);
    if (!post) return;

    if (!isAdmin && post.username !== currentUser?.username) {
      alert("You can only delete your own posts.");
      return;
    }

    if (!window.confirm("Delete this post permanently?")) return;
    try {
      await api.deletePost(slug);
      setPosts(posts.filter((p) => p.slug !== slug));
    } catch (_error: any) {
      alert(_error.response?.data?.detail || "Failed to delete post");
    }
  };

  const handleDeleteUser = async (username: string) => {
    if (username === currentUser?.username) {
      alert("You cannot delete yourself.");
      return;
    }
    if (!window.confirm(`Delete user ${username} and all their data?`)) return;
    try {
      await api.deleteUser(username);
      setUsers(users.filter(u => u.username !== username));
    } catch (_error: any) {
      alert(_error.response?.data?.detail || "Failed to delete user");
    }
  };

  const handleUpdateRole = async (username: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "reader" : "admin";
    if (!window.confirm(`Change ${username}'s role to ${newRole}?`)) return;
    try {
      const updatedUser = await api.updateUserRole(username, newRole);
      setUsers(users.map(u => u.username === username ? updatedUser : u));
    } catch (_error: any) {
      alert(_error.response?.data?.detail || "Failed to update role");
    }
  };

  const handleDeleteComment = async (id: string) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await api.deleteComment(id);
      setAllComments(allComments.map(c =>
        c.id === id ? { ...c, is_deleted: true, content: "[Deleted]", username: "[deleted]" } : c
      ));
    } catch (_error: any) {
      alert(_error.response?.data?.detail || "Failed to delete comment");
    }
  };

  const isScheduled = (post: BlogPost) => {
    if (post.draft) return false;
    if (!post.pubDate) return false;

    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const pubDay = new Date(post.pubDate);
      pubDay.setHours(0, 0, 0, 0);

      if (pubDay > today) return true;
      if (pubDay < today) return false;

      if (post.pubTime) {
        const [hours, minutes] = post.pubTime.split(":").map(Number);
        const pubDateTime = new Date(today);
        pubDateTime.setHours(hours, minutes, 0, 0);
        return pubDateTime > new Date();
      }
      return false;
    } catch {
      return false;
    }
  };

  const commentsByPost = allComments.reduce((acc, comment) => {
    if (!acc[comment.post_slug]) {
      acc[comment.post_slug] = [];
    }
    acc[comment.post_slug].push(comment);
    return acc;
  }, {} as Record<string, Comment[]>);

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.slug.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (loading && posts.length === 0 && users.length === 0 && allComments.length === 0)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="skeleton w-8 h-8 rounded-full" />
      </div>
    );

  return (
    <div className="page-container space-y-8 py-12">
      <section className="surface-sm section-compact">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-xl font-serif font-semibold text-heading">Administration</h1>
            <p className="text-muted text-sm">
              {activeTab === "posts" && "Manage your blog stories and drafts."}
              {activeTab === "users" && "Manage user accounts and permissions."}
              {activeTab === "comments" && "Moderate discussion across all posts."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("posts")}
              className={`btn btn-sm ${activeTab === "posts" ? "btn-primary" : "btn-ghost"}`}
            >
              <FileText size={14} /> Posts
            </button>
            {isAdmin && (
              <>
                <button
                  onClick={() => setActiveTab("users")}
                  className={`btn btn-sm ${activeTab === "users" ? "btn-primary" : "btn-ghost"}`}
                >
                  <Users size={14} /> Users
                </button>
                <button
                  onClick={() => setActiveTab("comments")}
                  className={`btn btn-sm ${activeTab === "comments" ? "btn-primary" : "btn-ghost"}`}
                >
                  <MessageSquare size={14} /> Comments
                </button>
              </>
            )}
          </div>

          {activeTab === "posts" && (
            <Link
              to="/admin/new"
              className="btn btn-sm btn-primary"
            >
              <Plus size={14} /> New post
            </Link>
          )}
        </div>

        <div className="relative w-full max-w-md mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" size={16} />
          <Input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-8"
          />
        </div>
      </section>

      {loading && <div className="flex justify-center py-10"><div className="skeleton w-8 h-8 rounded-full" /></div>}

      {activeTab === "posts" && !loading && (
        <section className="section">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th className="w-1/3">Story</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Views</th>
                  <th className="text-center">Author</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => (
                  <TableRow key={post.slug} hoverable>
                    <TableCell>
                      <Link to={`/posts/${post.slug}`} target="_blank" className="font-semibold text-accent hover:text-accent-hover">
                        {post.title}
                      </Link>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        post.draft
                          ? "bg-surface text-muted border border-border"
                          : isScheduled(post)
                            ? "bg-accent-subtle text-accent-hover border border-accent/20"
                            : "bg-success-bg text-success border border-success/20"
                      }`}>
                        {post.draft ? "Draft" : isScheduled(post) ? "Scheduled" : "Live"}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm font-semibold text-muted">
                        <Eye size={12} className="mr-1 text-faint" />
                        {post.views || 0}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-xs font-semibold text-muted uppercase tracking-tighter">
                        {post.username}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Link to={`/admin/edit/${post.slug}`} className="btn-icon text-muted hover:text-accent-hover">
                          <Edit size={16} />
                        </Link>
                        <button onClick={() => handleDeletePost(post.slug)} className="btn-icon text-muted hover:text-error">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>
          {filteredPosts.length === 0 && (
            <div className="empty-state">
              <FileText size={32} className="mx-auto text-faint mb-4" />
              <p className="text-lg">No posts found.</p>
            </div>
          )}
        </section>
      )}

      {activeTab === "users" && isAdmin && !loading && (
        <section className="section">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th className="w-1/3">User</th>
                  <th className="text-center">Email</th>
                  <th className="text-center">Role</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <TableRow key={u.username} hoverable>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md surface-sm flex items-center justify-center text-muted font-bold text-xs">
                          {u.username[0].toUpperCase()}
                        </div>
                        <span className="font-semibold text-accent">{u.username}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm text-muted">{u.email}</span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wider border ${
                        u.is_admin ? "bg-accent-subtle text-accent-hover border-accent/20" : "surface text-muted border-border"
                      }`}>
                        {u.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleUpdateRole(u.username, u.role)} className="btn-icon text-muted hover:text-accent-hover" title="Toggle admin role">
                          <Shield size={16} />
                        </button>
                        <button onClick={() => handleDeleteUser(u.username)} className="btn-icon text-muted hover:text-error">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === "comments" && isAdmin && !loading && (
        <section className="section space-y-4">
          {Object.entries(commentsByPost).map(([slug, comments]) => (
            <div key={slug} className="surface-sm">
              <button
                onClick={() => setExpandedPosts(prev => ({ ...prev, [slug]: !prev[slug] }))}
                className="w-full flex items-center justify-between px-4 py-3 surface-sm font-semibold text-accent border border-border"
              >
                <div className="flex items-center gap-3">
                  <FileText size={16} />
                  <span>{slug}</span>
                  <span className="px-2 py-0.5 text-[10px] font-semibold text-muted rounded-md">
                    {comments.length} comments
                  </span>
                </div>
                {expandedPosts[slug] ? <ChevronDown size={16} className="text-muted" /> : <ChevronRight size={16} className="text-muted" />}
              </button>

              {expandedPosts[slug] && (
                <div className="divide-y divide-border border-t border-border">
                  {comments.map((comment) => (
                    <div key={comment.id} className="p-4 flex justify-between items-start hover:bg-surface-hover transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-semibold ${comment.username === "[deleted]" ? "text-faint italic" : "text-accent"}`}>
                            {comment.username}
                          </span>
                          <span className="text-xs text-muted tracking-widest uppercase">
                            {new Date(comment.created_at).toLocaleString()}
                          </span>
                        </div>
                        <p className={`text-sm ${comment.is_deleted ? "text-faint italic" : "text-body"}`}>
                          {comment.content}
                        </p>
                      </div>
                      {!comment.is_deleted && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="btn-icon text-muted hover:text-error"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {Object.keys(commentsByPost).length === 0 && (
            <div className="empty-state">
              <MessageSquare size={32} className="mx-auto text-faint mb-4" />
              <p className="text-lg">No comments to moderate.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

AdminDashboard.displayName = "AdminDashboard";

export default AdminDashboard;
