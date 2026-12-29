import React from "react";
import { updates, Update } from "./updatesData";

const badgeStyles: Record<Update["type"], { label: string; className: string }> = {
  blog: {
    label: "Blog",
    className: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900",
  },
  presentation: {
    label: "登壇",
    className: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-900",
  },
  readBook: {
    label: "読了",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900",
  },
  unreadBook: {
    label: "積読",
    className: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900",
  },
  project: {
    label: "制作",
    className: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-900",
  },
};

const stripPrefix = (title: string) =>
  title.replace(/^(ブログ投稿|読み終わりました|購入して積読に追加|こちらで発表|公開・更新):\s*/, "");

const LatestUpdates: React.FC = () => {
  const recentUpdates = updates.slice(0, 8);

  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          最新の活動
        </h2>
        <span className="text-xs text-foreground-muted">
          直近 {recentUpdates.length} 件 / 全 {updates.length} 件
        </span>
      </div>

      <ul className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface overflow-hidden">
        {recentUpdates.map((update) => {
          const badge = badgeStyles[update.type];
          return (
            <li key={update.id}>
              <a
                href={update.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-5 py-4 hover:bg-surface-muted transition-colors"
              >
                <div className="flex items-center gap-2.5 shrink-0">
                  <time className="font-mono text-xs text-foreground-muted w-[86px]">
                    {update.date}
                  </time>
                  <span
                    className={`inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium min-w-[52px] ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </div>
                <span className="text-sm font-medium text-foreground line-clamp-2 sm:line-clamp-1">
                  {stripPrefix(update.title)}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default LatestUpdates;
