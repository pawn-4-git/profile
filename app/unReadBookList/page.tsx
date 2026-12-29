import Link from "next/link";
import { Book } from "../book/readBook";
import { unreadBooks } from "../book/unReadBook";
import { generateBookMetadata } from "../book/metadata";

export const generateMetadata = () => {
  return generateBookMetadata(unreadBooks, "積読本一覧", "これから読みたい本のリストです。");
};

export default function Page() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link href="/book" className="text-sm text-accent hover:underline">
          ← Books に戻る
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
          積読本一覧
        </h1>
        <p className="mt-2 text-sm text-foreground-muted">
          これから読みたい本のリスト（全 {unreadBooks.length} 冊）
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {unreadBooks.map((book: Book, idx: number) => (
          <a
            key={idx}
            href={book.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-border-subtle bg-surface p-5 flex flex-col sm:flex-row gap-5 items-start hover:border-accent transition-colors"
          >
            {book.imageUrl ? (
              <img
                src={book.imageUrl}
                alt={book.title}
                className="w-24 sm:w-28 h-36 sm:h-40 object-cover rounded-lg shadow-sm shrink-0"
              />
            ) : (
              <div className="w-24 sm:w-28 h-36 sm:h-40 rounded-lg bg-surface-muted border border-border-subtle flex items-center justify-center text-xs text-foreground-muted shrink-0">
                No Image
              </div>
            )}
            <div className="flex-1 min-w-0 flex flex-col gap-1.5">
              {book.date && (
                <time className="font-mono text-xs text-foreground-muted">
                  追加日: {book.date}
                </time>
              )}
              <h2 className="text-lg font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">
                {book.title}
              </h2>
              <p className="text-sm text-foreground-muted">{book.author}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
