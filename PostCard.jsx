const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function PostCard({ post }) {
  return (
    <article className="card">
      <span className="category">{post.category}</span>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
      <ul className="tags">
        {post.tags.map((tag) => (
          <li key={tag}>#{tag}</li>
        ))}
      </ul>
      <footer>
        <span>{post.author}</span>
        <span>
          {formatDate(post.date)} · {post.readTime} min read
        </span>
      </footer>
    </article>
  );
}
