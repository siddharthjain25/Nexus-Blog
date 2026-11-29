import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { BlogPost } from "../types";
import { ArrowLeft, Share2, Check, Eye, Heart } from "lucide-react";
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
    <div className="page-container-narrow">
      <div className="empty-state">
        <h2 className="text-xl font-semibold text-heading">Post not found</h2>
        <Link to="/" className="link-sm font-medium">
          Back to stories
          <ArrowLeft size={14} className="ml-1" />
        </Link>
      </div>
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
    <div className="page-container-wide space-y-10">
      <Link to="/" className="link-sm font-medium text-muted flex items-center gap-1.5">
        <ArrowLeft size={14} />
        Back to stories
      </Link>

      <article className="section">
        <header className="article-header">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="article-title">{post.title}</h1>

          <div className="article-meta">
            <Link to={`/user/${post.username}`} className="text-accent hover:text-accent-hover font-semibold">
              {post.username}
            </Link>
            <span className="text-faint">•</span>
            <span>{formatDate(post.pubDate || "")}</span>
            <span className="text-faint">•</span>
            <span>{readingTime} min read</span>
            <span className="text-faint">•</span>
            <span className="flex items-center gap-1">
              <Eye size={14} className="mr-1" />
              {post.views || 0}
            </span>
            <span className="text-faint">•</span>
            <span className="flex items-center gap-1">
              <Heart size={14} className={liked ? "text-error fill-error" : "text-muted"} />
              {post.likes || 0}
            </span>
          </div>
        </header>

        <div className="article-body prose prose-invert max-w-none">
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
              },
            }}
          >
            {post.body || ""}
          </ReactMarkdown>
        </div>

        <div className="divider mt-8"></div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleLike}
            disabled={liked || liking}
            className={`btn btn-sm ${liked ? "btn-error" : "btn-ghost"} ${liking ? "opacity-50" : ""}`}
          >
            <Heart size={18} className={liked ? "fill-error" : ""} />
            <span>{liked ? "Liked" : "Like"}</span>
            {post.likes > 0 && <span className="ml-1 text-xs text-muted">{post.likes}</span>}
          </button>

          <button
            onClick={handleShare}
            className="btn btn-sm btn-ghost"
          >
            {copied ? (
              <>
                <Check size={18} />
                <span>Copied</span>
              </>
            ) : (
              <Share2 size={18} />
            )}
          </button>
        </div>

        <Comments postSlug={post.slug} />
      </article>
    </div>
  );
};

export default PostDetail;
