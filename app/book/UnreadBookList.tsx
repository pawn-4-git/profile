import React from "react";
import { unreadBooks } from "./unReadBook";

const UnreadBookList: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {unreadBooks.slice(0, 3).map((book, idx) => (
        <a
          key={idx}
          href={book.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-2xl border border-border-subtle bg-surface p-5 flex flex-col items-center text-center hover:border-accent transition-colors"
        >
          {book.imageUrl ? (
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-28 h-40 object-cover rounded-lg shadow-sm mb-4"
            />
          ) : (
            <div className="w-28 h-40 rounded-lg bg-surface-muted border border-border-subtle flex items-center justify-center text-xs text-foreground-muted mb-4">
              No Image
            </div>
          )}
          <h3 className="text-sm font-semibold leading-snug text-foreground group-hover:text-accent transition-colors line-clamp-2">
            {book.title}
          </h3>
          <p className="mt-1.5 text-xs text-foreground-muted">{book.author}</p>
        </a>
      ))}
    </div>
  );
};

export default UnreadBookList;
