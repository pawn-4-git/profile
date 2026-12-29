import Link from "next/link";
import { books as readBooks, Book } from "../book/readBook";
import { generateBookMetadata } from "../book/metadata";

export const generateMetadata = () => {
  return generateBookMetadata(readBooks, "既読本一覧", "これまでに読んだ本のリストです。");
};

export default function Page() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link href="/book" className="text-sm text-accent hover:underline">
          ← Books に戻る
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
          既読本一覧
        </h1>
        <p className="mt-2 text-sm text-foreground-muted">
          これまでに読んだ本と感想メモ（全 {readBooks.length} 冊）
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {readBooks.map((book: Book, idx: number) => (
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
                  読了日: {book.date}
                </time>
              )}
              <h2 className="text-lg font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">
                {book.title}
              </h2>
              <p className="text-sm text-foreground-muted">{book.author}</p>
              {book.review && (
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  {book.review}
                </p>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
