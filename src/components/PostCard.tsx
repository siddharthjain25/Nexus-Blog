import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Eye, Heart } from "lucide-react";
import { Badge } from "./ui/Badge";

export interface PostCardProps {
  post: {
    slug: string;
    title: string;
    description?: string | null;
    body?: string | null;
    pubDate?: string | null;
    tags: string[];
    username: string;
    views?: number;
    likes?: number;
    draft?: boolean;
  };
  variant?: "default" | "compact";
}

const formatDate = (date: string | null | undefined) => {
  if (!date) return "No date";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const PostCard: React.FC<PostCardProps> = ({ post, variant = "default" }) => {
  const readingTime = Math.ceil(((post.body || post.description || "").split(" ").length) / 200) || 1;

  if (variant === "compact") {
    return (
      <article className="surface group">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-wider font-medium">
            <Calendar size={12} />
            {formatDate(post.pubDate || "")}
            <span className="w-1 h-1 bg-current opacity-30 rounded-full"></span>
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
              {post.views || 0}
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
              <svg className="ml-1 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="surface p-6 md:p-8 group">
      <div className="flex flex-wrap gap-2 mb-3">
        {post.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="default" className="text-[10px]">
            {tag}
          </Badge>
        ))}
        {post.draft && <Badge variant="error" className="text-[10px]">Draft</Badge>}
      </div>
      <Link to={`/posts/${post.slug}`} className="block">
        <h2 className="text-xl md:text-2xl font-serif font-semibold text-heading leading-tight group-hover:text-accent transition-colors mb-2">
          {post.title}
        </h2>
      </Link>
      <p className="text-sm text-body line-clamp-3 leading-relaxed mb-4">
        {post.description || post.body?.substring(0, 220) + "..."}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            {formatDate(post.pubDate || "")}
          </span>
          <span className="flex items-center gap-1">
            <Eye size={12} />
            {post.views || 0}
          </span>
          <span className="flex items-center gap-1">
            <Heart size={12} />
            {post.likes || 0}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs font-medium text-muted uppercase tracking-wider">
          {readingTime} min read
        </div>
      </div>
    </article>
  );
};

PostCard.displayName = "PostCard";
