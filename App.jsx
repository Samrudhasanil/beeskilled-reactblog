import { useMemo, useState } from "react";
import posts from "./data/posts.json";
import SearchBar from "./components/SearchBar.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import PostCard from "./components/PostCard.jsx";

const categories = ["All", ...new Set(posts.map((post) => post.category))];

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  const visiblePosts = useMemo(() => {
    const term = query.trim().toLowerCase();
    return posts
      .filter((post) => category === "All" || post.category === category)
      .filter((post) =>
        [post.title, post.excerpt, post.author, ...post.tags]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
      .sort((a, b) =>
        sort === "newest"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date)
      );
  }, [query, category, sort]);

  function resetFilters() {
    setQuery("");
    setCategory("All");
  }

  return (
    <div className="container">
      <header>
        <h1>The Dev Journal</h1>
        <p>Short reads on web development, design and careers.</p>
      </header>

      <section className="controls">
        <div className="row">
          <SearchBar value={query} onChange={setQuery} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort posts"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
        <CategoryFilter
          categories={categories}
          selected={category}
          onSelect={setCategory}
        />
      </section>

      <p className="count" aria-live="polite">
        Showing {visiblePosts.length} of {posts.length} posts
      </p>

      {visiblePosts.length > 0 ? (
        <main className="grid">
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </main>
      ) : (
        <div className="empty">
          <p>No posts match your search.</p>
          <button onClick={resetFilters}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
