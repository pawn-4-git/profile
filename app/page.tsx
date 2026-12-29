import Link from "next/link";
import LatestUpdates from "./top/LatestUpdates";
import profileInfo from "./profileInfo";
import { blogPosts } from "./blog/blogInfo";
import { presentationEvents } from "./presentation/presentationEventData";
import { books } from "./book/readBook";
import { unreadBooks } from "./book/unReadBook";
import { projects } from "./projects/projectsData";

export default function Home() {
  const stats = [
    { label: "Projects", value: projects.length, href: "/projects" },
    { label: "Blog Posts", value: blogPosts.length, href: "/blog" },
    { label: "Presentations", value: presentationEvents.length, href: "/presentation" },
    { label: "Books Read", value: books.length, href: "/readBookList" },
    { label: "Reading List", value: unreadBooks.length, href: "/unReadBookList" },
  ];

  const featuredProjects = projects.slice(0, 4);

  return (
    <div className="flex flex-col gap-12">
      <section className="rounded-2xl border border-border-subtle bg-surface p-7 sm:p-10 shadow-sm">
        <div className="flex flex-col gap-5">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-foreground">
            Profile
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {profileInfo.name}
            </h1>
            {profileInfo.title && (
              <p className="mt-2 text-base font-medium text-accent-foreground">
                {profileInfo.title}
              </p>
            )}
            <p className="mt-3 text-base text-foreground-muted max-w-2xl">
              {profileInfo.introduction ||
                "自作ツールやChrome拡張の公開、技術ブログの執筆、LT・勉強会での登壇、読書メモなどのアウトプットをまとめています。"}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              作ったもの一覧を見る
            </Link>
            <a
              href={profileInfo.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-4 py-2 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href={profileInfo.contact.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-4 py-2 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href={profileInfo.contact.SpeakerDeck}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-4 py-2 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              Speaker Deck
            </a>
            <a
              href="https://qiita.com/ho-rai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-background px-4 py-2 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              Qiita
            </a>
          </div>
        </div>
      </section>

      <section aria-label="コンテンツ概要" className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
        {stats.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group rounded-xl border border-border-subtle bg-surface p-4 sm:p-5 hover:border-accent transition-colors"
          >
            <div className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
              {item.value}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-foreground-muted">
              {item.label}
            </div>
          </Link>
        ))}
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            最近の制作物
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-accent hover:underline"
          >
            すべて見る（{projects.length}件） →
          </Link>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {featuredProjects.map((project) => (
            <li
              key={project.id}
              className="rounded-2xl border border-border-subtle bg-surface p-5 flex flex-col justify-between gap-3 hover:border-accent transition-colors"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-start justify-between gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-foreground hover:text-accent transition-colors break-words"
                  >
                    {project.name}
                  </a>
                  <time className="font-mono text-xs text-foreground-muted shrink-0 pt-0.5">
                    {project.updatedAt}
                  </time>
                </div>
                {project.description && (
                  <p className="text-sm text-foreground-muted line-clamp-2">
                    {project.description}
                  </p>
                )}
              </div>
              {project.language && (
                <span className="text-xs text-foreground-muted">
                  {project.language}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <LatestUpdates />
    </div>
  );
}
