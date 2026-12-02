import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import { posts, formatDate } from '../posts';

export default function Blog() {
  return (
      <div className="Page-wrapper">
        <Nav />
        <div className="Blog-container">
          {posts.length === 0 && <p className="Blog-empty">Nothing here yet.</p>}
          {posts.map((post) => (
              <article className="Blog-list-item" key={post.slug}>
                <p className="Blog-date">
                  {formatDate(post.date)}
                  {post.draft && <span className="Blog-draft-tag">Draft</span>}
                </p>
                <h2 className="Blog-list-title">
                  <Link className="Blog-list-link" to={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>
                <p className="Blog-summary">{post.summary}</p>
              </article>
          ))}
        </div>
      </div>
  );
}
