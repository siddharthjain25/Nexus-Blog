import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { useAuth } from "../context/AuthContext";
import { Save, ArrowLeft, Loader2, Info, Eye, Edit3 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const PostEditor: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const isEditing = !!slug;

  const [post, setPost] = useState<BlogPost>({
    title: "",
    slug: "",
    description: "",
    body: "",
    pubDate: new Date().toISOString().split("T")[0],
    pubTime: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    username: user?.username || "admin",
    tags: [],
    draft: true,
    timezone: "Asia/Kolkata",
    hideEditPost: false,
    views: 0,
    likes: 0,
  });

  useEffect(() => {
    if (user && !isEditing) {
      setPost((prev) => ({ ...prev, username: user.username }));
    }
  }, [user, isEditing]);

  const [tagString, setTagString] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [viewMode, setViewMode] = useState<"edit" | "preview" | "split">("split");

  useEffect(() => {
    if (isEditing) {
      const fetchPost = async () => {
        try {
          const data = await api.getPost(slug);

          if (!isAdmin && data.username !== user?.username) {
            alert("You don't have permission to edit this post.");
            navigate("/admin");
            return;
          }

          setPost(data);
          setTagString(data.tags?.join(", ") || "");
        } catch (error) {
          console.error("Failed to fetch post", error);
          navigate("/admin");
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [slug, isEditing, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updatedPost = {
        ...post,
        tags: tagString.split(",").map((t) => t.trim()).filter((t) => t !== ""),
      };
      await api.savePost(updatedPost);
      navigate("/admin");
    } catch (error) {
      console.error("Failed to save post", error);
      alert("Error saving post. Check console.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="skeleton w-8 h-8 rounded-full" />
    </div>
  );

  const viewModeTabs = [
    { id: "edit", label: "Edit", icon: Edit3 },
    { id: "split", label: "Split", icon: null },
    { id: "preview", label: "Preview", icon: Eye },
  ] as const;

  return (
    <div className="page-container space-y-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div className="flex items-center gap-4">
          <Link to="/admin" className="link-sm font-medium text-muted flex items-center gap-1.5">
            <ArrowLeft size={14} />
            Back
          </Link>
          <div className="flex items-center gap-1 border-l border-border pl-4">
            {viewModeTabs.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`btn btn-sm px-2 py-1 ${viewMode === mode.id ? "btn-primary" : "btn-ghost"} ${mode.id === "split" ? "hidden lg:flex" : ""}`}
              >
                {mode.icon && <mode.icon size={14} />}
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="btn btn-sm btn-ghost"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="btn btn-sm btn-primary"
          >
            {saving ? <Loader2 className="animate-spin size={16}" /> : <Save size={16} />}
            {isEditing ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      <div className={`grid gap-6 ${viewMode === "split" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
        {(viewMode === "edit" || viewMode === "split") && (
          <div className="space-y-5">
            <div className="surface-sm">
              <input
                type="text"
                required
                placeholder="Story title"
                value={post.title}
                onChange={(e) =>
                  setPost({
                    ...post,
                    title: e.target.value,
                    slug: isEditing
                      ? post.slug
                      : e.target.value.toLowerCase().replace(/ /g, "-").replace(/[^\w-]/g, ""),
                  })}
                className="w-full text-2xl font-serif font-semibold text-heading bg-transparent border-none outline-none placeholder:text-faint"
              />

              <div className="flex flex-wrap gap-3 items-center text-xs mt-4">
                <div className="flex items-center gap-2 px-3 py-2 surface-sm border border-border rounded-md">
                  <span className="text-faint font-mono">slug:</span>
                  <input
                    type="text"
                    required
                    value={post.slug}
                    readOnly={isEditing}
                    onChange={(e) => setPost({ ...post, slug: e.target.value })}
                    className="bg-transparent border-none outline-none text-accent font-mono w-40"
                  />
                </div>

                <div className="flex items-center gap-2 px-3 py-2 surface-sm border border-border rounded-md">
                  <span className="text-faint">Tags:</span>
                  <input
                    type="text"
                    placeholder="tech, react"
                    value={tagString}
                    onChange={(e) => setTagString(e.target.value)}
                    className="bg-transparent border-none outline-none text-body w-32"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none px-3 py-2 surface-sm border border-border rounded-md">
                  <input
                    type="checkbox"
                    checked={post.draft}
                    onChange={(e) => setPost({ ...post, draft: e.target.checked })}
                    className="w-4 h-4 rounded border-border bg-input text-accent focus:ring-accent"
                  />
                  <span className="text-muted">Draft</span>
                </label>
              </div>

              <div className="flex flex-wrap gap-4 items-center mt-4">
                <div className="flex items-center gap-3 px-3 py-2 surface-sm border border-border rounded-lg">
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                    Schedule
                  </span>
                  <input
                    type="date"
                    value={post.pubDate || ""}
                    onChange={(e) => setPost({ ...post, pubDate: e.target.value })}
                    className="bg-transparent border-none outline-none text-muted text-xs font-bold"
                  />
                  <input
                    type="time"
                    value={post.pubTime || ""}
                    onChange={(e) => setPost({ ...post, pubTime: e.target.value })}
                    className="bg-transparent border-none outline-none text-muted text-xs font-bold"
                  />
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-muted uppercase tracking-wider">
                    Markdown content
                  </label>
                  <div className="flex items-center gap-1 text-xs text-faint italic">
                    <Info size={12} /> Supports GFM
                  </div>
                </div>
                <textarea
                  required
                  value={post.body}
                  onChange={(e) => setPost({ ...post, body: e.target.value })}
                  placeholder="Tell your story..."
                  className="w-full h-[600px] p-4 surface-sm border border-border rounded-md text-body font-mono text-sm focus:border-accent focus:ring-accent outline-none transition-all leading-relaxed overflow-y-auto"
                />
              </div>
            </div>
          </div>
        )}

        {(viewMode === "preview" || viewMode === "split") && (
          <div className="space-y-5 lg:sticky lg:top-24 h-fit max-h-[calc(100vh-100px)] overflow-y-auto">
            <div className="surface-sm p-4 lg:p-6 min-h-[800px]">
              <div className="article-body prose prose-invert max-w-none">
                <h1 className="text-3xl font-serif font-semibold text-heading mb-6">
                  {post.title || "Untitled story"}
                </h1>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ _node, inline, className, children, ...props }: any) {
                      const match = /language-(\w+)/.exec(className || "");
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={match[1]}
                          PreTag="div"
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {post.body || "*Start typing to see the preview...*"}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

PostEditor.displayName = "PostEditor";

export default PostEditor;
