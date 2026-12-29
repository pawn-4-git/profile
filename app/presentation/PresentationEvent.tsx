import React from "react";
import Image from "next/image";
import { presentationEvents } from "./presentationEventData";

const PresentationEventList: React.FC = () => {
  return (
    <section className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Presentations
        </h1>
        <p className="mt-2 text-sm text-foreground-muted">
          勉強会・LT会での登壇履歴と発表資料（全 {presentationEvents.length} 件）
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4">
        {presentationEvents.map((event) => (
          <li
            key={event.id}
            className="rounded-2xl border border-border-subtle bg-surface p-5 hover:border-accent transition-colors"
          >
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
              {event.thumbnailUrl && (
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-44 aspect-[16/10] shrink-0 overflow-hidden rounded-xl bg-surface-muted border border-border-subtle"
                >
                  <Image
                    src={event.thumbnailUrl}
                    alt={event.title}
                    width={320}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </a>
              )}
              <div className="flex-1 min-w-0 flex flex-col gap-2">
                <time className="font-mono text-xs text-foreground-muted">
                  開催日: {event.date}
                </time>
                <a
                  href={event.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold leading-snug text-foreground hover:text-accent transition-colors"
                >
                  {event.title}
                </a>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg border border-border-subtle bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
                  >
                    イベントページ
                  </a>
                  {event.slideUrl && (
                    <a
                      href={event.slideUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-foreground hover:opacity-90 transition-opacity"
                    >
                      登壇資料を見る
                    </a>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PresentationEventList;
