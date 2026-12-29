"use client";

import { useState } from "react";
import Image from "next/image";
import { blogPosts, BlogPost } from "./blogInfo";

export default function Page() {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);

  const handlePrevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  const pagination = (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={handlePrevPage}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg border border-border-subtle bg-surface text-sm font-medium text-foreground hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        前へ
      </button>
      <span className="text-sm text-foreground-muted tabular-nums">
        {currentPage} / {totalPages}
      </span>
      <button
        type="button"
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg border border-border-subtle bg-surface text-sm font-medium text-foreground hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        次へ
      </button>
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Blog</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          Qiita や技術ブログに公開した記事の一覧（全 {blogPosts.length} 件）
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {currentPosts.map((post: BlogPost) => (
          <article
            key={post.id}
            className="group rounded-2xl border border-border-subtle bg-surface p-4 sm:p-5 hover:border-accent transition-colors"
          >
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start"
            >
              <div className="w-full sm:w-44 aspect-[16/10] shrink-0 overflow-hidden rounded-xl bg-surface-muted border border-border-subtle">
                <Image
                  src={post.thumbnail}
                  alt={post.title}
                  width={320}
                  height={200}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
              <div className="flex-1 min-w-0">
                <time className="font-mono text-xs text-foreground-muted">
                  {post.date}
                </time>
                <h2 className="mt-1 text-lg font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                {post.summary && (
                  <p className="mt-2 text-sm text-foreground-muted line-clamp-3">
                    {post.summary}
                  </p>
                )}
              </div>
            </a>
          </article>
        ))}
      </div>

      {totalPages > 1 && pagination}
    </div>
  );
}
