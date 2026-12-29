import Link from "next/link";
import BookList from "./BookList";
import UnreadBookList from "./UnreadBookList";
import { books } from "./readBook";
import { unreadBooks } from "./unReadBook";

export default function Page() {
  return (
    <div className="flex flex-col gap-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Books</h1>
        <p className="mt-2 text-sm text-foreground-muted">
          読んだ本と、これから読みたい積読リストです。
        </p>
      </div>

      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            既読本
          </h2>
          <Link
            href="/readBookList"
            className="text-sm font-medium text-accent hover:underline"
          >
            すべて見る（{books.length}冊） →
          </Link>
        </div>
        <BookList />
      </section>

      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            積読本
          </h2>
          <Link
            href="/unReadBookList"
            className="text-sm font-medium text-accent hover:underline"
          >
            すべて見る（{unreadBooks.length}冊） →
          </Link>
        </div>
        <UnreadBookList />
      </section>
    </div>
  );
}
