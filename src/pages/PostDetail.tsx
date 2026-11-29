import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { Calendar, ArrowLeft, Clock, Share2, Check, Eye, Heart } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import Comments from "../components/Comments";
import { PostDetailSkeleton } from "../components/Skeleton";
import { Badge } from "../components/ui/Badge";
import { useAuth } from "../context/AuthContext";

interface PostDetailProps {
  initialPost?: BlogPost;
}

const PostDetail: React.FC<PostDetailProps> = ({ initialPost }) => {
  const { slug: urlSlug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const slug = urlSlug || initialPost?.slug;
  const [post, setPost] = useState<BlogPost | null>(initialPost || null);
  const [loading, setLoading] = useState(!initialPost);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    const likedPosts = JSON.parse(typeof window !== "undefined" ? localStorage.getItem("liked_posts") || "[]" : "[]");
    if (slug && likedPosts.includes(slug)) {
      setLiked(true);
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      api.trackView(slug);
    }
  }, [slug]);

  const handleLike = async () => {
    if (!slug || liked || liking) return;

    if (!isAuthenticated) {
      if (window.confirm("You need to be logged in to like posts. Go to login?")) {
        navigate("/login");
      }
      return;
    }

    setLiking(true);
    try {
      const data = await api.likePost(slug);
      if (post) {
        setPost({ ...post, likes: data.likes });
      }
      setLiked(true);
      const likedPosts = JSON.parse(localStorage.getItem("liked_posts") || "[]");
      likedPosts.push(slug);
      localStorage.setItem("liked_posts", JSON.stringify(likedPosts));
    } catch (err) {
      console.error("Failed to like post", err);
    } finally {
      setLiking(false);
    }
  };

  useEffect(() => {
    if (initialPost) return;
    const fetchPost = async () => {
      if (!slug) return;
      try {
        const data = await api.getPost(slug);
        setPost(data);
      } catch (error) {
        console.error("Failed to fetch post", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug, initialPost]);

  const handleShare = async () => {
    const shareData = {
      title: post?.title,
      text: post?.description,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Error sharing", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy", err);
      }
    }
  };

  if (loading) return <PostDetailSkeleton />;

  if (!post) return (
    <div className="text-center py-24 surface border border-slate-200 dark:border-slate-800 rounded-2xl">
      <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Post not found</h2>
      <Link to="/" className="mt-4 inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
        Go back home
        <ArrowLeft size={14} />
      </Link>
    </div>
  );

  const formatDate = (date: string) => {
    if (!date) return "No date";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const readingTime = Math.ceil((post.body || "").split(" ").length / 200);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to stories</span>
      </Link>

      <article className="reading-container">
        <header className="space-y-6 mb-12">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <Badge key={tag} variant="primary">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-blue-600 dark:text-blue-400 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-8">
            <Link to={`/user/${post.username}`} className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
              <div className="w-8 h-8 rounded-full surface flex items-center justify-center text-slate-500 dark:text-slate-400 font-bold border border-slate-200 dark:border-slate-800 group-hover:border-blue-600 dark:group-hover:border-blue-400 transition-colors">
                {post.username[0]?.toUpperCase()}
              </div>
              <span className="font-semibold">{post.username}</span>
            </Link>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(post.pubDate || "")}
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock size={14} />
              {readingTime} min read
            </span>
            <span className="flex items-center gap-1.5">
              <Eye size={14} />
              {post.views || 0}
            </span>
            <span className="flex items-center gap-1.5 text-rose-500/80">
              <Heart size={14} className={liked ? "fill-rose-500" : "fill-rose-500/20"} />
              {post.likes || 0}
            </span>
          </div>
        </header>

        <div className="prose prose-invert max-w-none prose-pre:p-0">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ node, ...props }: any) => {
                const id = String(props.children).toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
                return <h2 id={id} {...props} />;
              },
              h3: ({ node, ...props }: any) => {
                const id = String(props.children).toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
                return <h3 id={id} {...props} />;
              },
              code({ node, inline, className, children, ...props }: any) {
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
              }
            }}
          >
            {post.body || ""}
          </ReactMarkdown>
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <button
              onClick={handleLike}
              disabled={liked || liking}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg ${
                liked
                  ? "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                  : "bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              <Heart size={20} className={liked ? "fill-rose-500" : ""} />
              <span>{liked ? "Liked Story" : "Like Story"}</span>
              {post.likes > 0 && <span className="ml-1 opacity-60">{post.likes}</span>}
            </button>

            <button
              onClick={handleShare}
              className={`p-2.5 rounded-lg transition-all flex items-center gap-2 text-sm font-medium ${
                copied
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {copied ? (
                <>
                  <Check size={20} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 size={20} />
                </>
              )}
            </button>
          </div>
          <div className="text-slate-500 dark:text-slate-400 text-xs italic">
            Last updated: {new Date(post.pubDate || "").toLocaleDateString()}
          </div>
        </footer>

        <Comments postSlug={post.slug} />
      </article>
    </div>
  );
};

export default PostDetail;
