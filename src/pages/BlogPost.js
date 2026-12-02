import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import Nav from '../components/Nav';
import { getPost, formatDate } from '../posts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const html = useMemo(() => (post ? marked.parse(post.body.trim()) : ''), [post]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) document.title = `${post.title} | Pablo Salamanca`;
    return () => {
      document.title = 'Pablo Salamanca';
    };
  }, [post]);

  return (
      <div className="Page-wrapper">
        <Nav />
        <div className="Blog-container">
          {post ? (
              <article>
                <p className="Blog-date">
                  {formatDate(post.date)}
                  {post.draft && <span className="Blog-draft-tag">Draft</span>}
                </p>
                <h1 className="Blog-post-title">{post.title}</h1>
                {/* Post bodies are markdown written by the site owner, not user input. */}
                <div className="Blog-post-body" dangerouslySetInnerHTML={{ __html: html }} />
              </article>
          ) : (
              <p className="Blog-empty">That post doesn't exist.</p>
          )}
          <Link className="Blog-back-link" to="/blog">← All posts</Link>
        </div>
      </div>
  );
}
