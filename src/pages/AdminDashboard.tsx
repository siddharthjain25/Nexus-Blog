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
import { Badge } from "../components/ui/Badge";
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from "../components/ui/Table";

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
    } catch (error: any) {
      if (error.response?.status === 401) logout();
      console.error(`Failed to fetch ${activeTab}`, error);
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
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to delete post");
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
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to delete user");
    }
  };

  const handleUpdateRole = async (username: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "reader" : "admin";
    if (!window.confirm(`Change ${username}'s role to ${newRole}?`)) return;
    try {
      const updatedUser = await api.updateUserRole(username, newRole);
      setUsers(users.map(u => u.username === username ? updatedUser : u));
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to update role");
    }
  };

  const handleDeleteComment = async (id: string) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await api.deleteComment(id);
      setAllComments(allComments.map(c =>
        c.id === id ? { ...c, is_deleted: true, content: "[Deleted]", username: "[deleted]" } : c
      ));
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to delete comment");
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
    } catch (e) {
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
        <div className="w-8 h-8 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
            Administration
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {activeTab === "posts" && "Manage your blog stories and drafts."}
            {activeTab === "users" && "Manage user accounts and permissions."}
            {activeTab === "comments" && "Moderate discussion across all posts."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
          <div className="surface border border-slate-200 dark:border-slate-800 p-1 rounded-xl shadow-inner">
            <button
              onClick={() => setActiveTab("posts")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "posts" ? "bg-blue-600 dark:bg-blue-500 text-white shadow-lg" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
            >
              <FileText size={16} />
              Posts
            </button>
            {isAdmin && (
              <>
                <button
                  onClick={() => setActiveTab("users")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "users" ? "bg-blue-600 dark:bg-blue-500 text-white shadow-lg" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
                >
                  <Users size={16} />
                  Users
                </button>
                <button
                  onClick={() => setActiveTab("comments")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "comments" ? "bg-blue-600 dark:bg-blue-500 text-white shadow-lg" : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"}`}
                >
                  <MessageSquare size={16} />
                  Comments
                </button>
              </>
            )}
          </div>

          <div className="flex gap-3">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" size={16} />
              <Input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-48 pl-10 pr-4 py-2.5"
              />
            </div>
            {activeTab === "posts" && (
              <Link
                to="/admin/new"
                className="flex items-center justify-center gap-2 bg-blue-600 dark:bg-blue-500 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 dark:hover:bg-blue-400 transition-all shadow-lg shadow-blue-600/20 dark:shadow-blue-500/20 font-semibold text-sm"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">New Post</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {loading && <div className="flex justify-center py-10"><div className="w-8 h-8 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin" /></div>}

      {activeTab === "posts" && !loading && (
        <div className="surface rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3">Story</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-center">Views</TableHead>
                <TableHead className="text-center">Author</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.map((post) => (
                <TableRow key={post.slug} hoverable>
                  <TableCell>
                    <Link to={`/posts/${post.slug}`} target="_blank" className="font-bold text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                      {post.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex gap-2 justify-center">
                      {post.draft ? (
                        <Badge variant="secondary" className="text-[10px]">
                          Draft
                        </Badge>
                      ) : isScheduled(post) ? (
                        <Badge variant="warning" className="text-[10px]">
                          Scheduled
                        </Badge>
                      ) : (
                        <Badge variant="success" className="text-[10px]">
                          Live
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="text-sm font-bold text-slate-500 dark:text-slate-400">
                      <Eye size={14} className="mr-1.5 text-slate-500 dark:text-slate-400" />
                      {post.views || 0}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tighter">
                      {post.username}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/edit/${post.slug}`} className="p-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-600/10 dark:hover:bg-blue-500/10 rounded-lg transition-colors">
                        <Edit size={16} />
                      </Link>
                      <button onClick={() => handleDeletePost(post.slug)} className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-500/10 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredPosts.length === 0 && (
            <div className="py-20 text-center text-slate-500 dark:text-slate-400">
              <FileText size={48} className="mx-auto mb-4 opacity-20" />
              <p>No posts found.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "users" && isAdmin && !loading && (
        <div className="surface rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3">User</TableHead>
                <TableHead className="text-center">Email</TableHead>
                <TableHead className="text-center">Role</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((u) => (
                <TableRow key={u.username} hoverable>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full surface flex items-center justify-center text-slate-500 dark:text-slate-400 font-bold text-xs">
                        {u.username[0].toUpperCase()}
                      </div>
                      <span className="font-bold text-blue-600 dark:text-blue-400">{u.username}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-sm text-slate-500 dark:text-slate-400">{u.email}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wider border ${u.is_admin ? "bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-600/20 dark:border-blue-500/20" : "surface text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800"}`}>
                      {u.role}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleUpdateRole(u.username, u.role)} className="p-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-600/10 dark:hover:bg-blue-500/10 rounded-lg transition-colors" title="Toggle Admin Role">
                        <Shield size={16} />
                      </button>
                      <button onClick={() => handleDeleteUser(u.username)} className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-500/10 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {activeTab === "comments" && isAdmin && !loading && (
        <div className="space-y-4">
          {Object.entries(commentsByPost).map(([slug, comments]) => (
            <div key={slug} className="surface rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
              <button
                onClick={() => setExpandedPosts(prev => ({ ...prev, [slug]: !prev[slug] }))}
                className="w-full px-6 py-4 flex items-center justify-between bg-blue-50 dark:bg-slate-900/20 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-blue-600 dark:text-blue-400" />
                  <span className="font-bold text-blue-600 dark:text-blue-400">{slug}</span>
                  <span className="px-2 py-0.5 surface text-slate-500 dark:text-slate-400 text-[10px] font-bold rounded-full">{comments.length} comments</span>
                </div>
                {expandedPosts[slug] ? <ChevronDown size={20} className="text-slate-500 dark:text-slate-400" /> : <ChevronRight size={20} className="text-slate-500 dark:text-slate-400" />}
              </button>

              {expandedPosts[slug] && (
                <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
                  {comments.map((comment) => (
                    <div key={comment.id} className="p-6 flex justify-between items-start hover:bg-blue-50 dark:hover:bg-slate-900/20 transition-colors group">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold ${comment.username === "[deleted]" ? "text-slate-500 dark:text-slate-400 italic" : "text-blue-600 dark:text-blue-400"}`}>{comment.username}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 tracking-widest uppercase">{new Date(comment.created_at).toLocaleString()}</span>
                        </div>
                        <p className={`text-sm leading-relaxed ${comment.is_deleted ? "text-slate-500 dark:text-slate-400 italic" : "text-slate-500 dark:text-slate-400"}`}>
                          {comment.content}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!comment.is_deleted && (
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-500/10 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {Object.keys(commentsByPost).length === 0 && (
            <div className="py-20 text-center text-slate-500 dark:text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
              <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
              <p>No comments to moderate.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

AdminDashboard.displayName = "AdminDashboard";

export default AdminDashboard;
