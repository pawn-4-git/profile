import type { Metadata } from "next";
import { projects } from "./projectsData";

export const metadata: Metadata = {
  title: "Projects",
  description: "GitHub で公開している自作ツール・サンプルコードの一覧です。",
};

const languageColors: Record<string, string> = {
  Java: "bg-orange-500",
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-500",
  Python: "bg-emerald-500",
  HTML: "bg-rose-500",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Projects
        </h1>
        <p className="mt-2 text-sm text-foreground-muted">
          GitHub 上で公開している自作ツール・拡張機能・サンプルコードの一覧（全 {projects.length} 件）
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <li
            key={project.id}
            className="rounded-2xl border border-border-subtle bg-surface p-5 flex flex-col justify-between gap-4 hover:border-accent transition-colors"
          >
            <div className="flex flex-col gap-2">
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
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {project.description}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-border-subtle">
              {project.language ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-foreground-muted">
                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full ${
                      languageColors[project.language] ?? "bg-slate-400"
                    }`}
                  />
                  {project.language}
                </span>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-foreground hover:opacity-90 transition-opacity"
                  >
                    デモ
                  </a>
                )}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-border-subtle bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
