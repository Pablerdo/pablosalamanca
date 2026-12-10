import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Nav from '../components/Nav';
import PostEditor from '../components/PostEditor';
import { getPost, formatDate, renderBody } from '../posts';

// The Edit button only exists under `npm start`; it is compiled out of the
// production site.
const canEdit = process.env.NODE_ENV === 'development';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const html = useMemo(() => (post ? renderBody(post.body) : ''), [post]);
  // Remembered per tab, so a save that triggers a page reload reopens the editor.
  // Adding ?edit to the post's address also opens it.
  const editKey = `editing:${slug}`;
  const [searchParams] = useSearchParams();
  const [editing, setEditingState] = useState(
      () => canEdit && (searchParams.has('edit') || sessionStorage.getItem(editKey) === '1'),
  );
  const setEditing = (on) => {
    if (on) sessionStorage.setItem(editKey, '1');
    else sessionStorage.removeItem(editKey);
    setEditingState(on);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (post) document.title = `${post.title} | Pablo Salamanca`;
    return () => {
      document.title = 'Pablo Salamanca';
    };
  }, [post]);

  if (canEdit && editing && post) {
    return (
        <div className="Page-wrapper">
          <Nav />
          <PostEditor key={post.slug} post={post} onClose={() => setEditing(false)} />
        </div>
    );
  }

  return (
      <div className="Page-wrapper">
        <Nav />
        <div className="Blog-container">
          {post ? (
              <article>
                <p className="Blog-date">
                  {formatDate(post.date)}
                  {post.draft && <span className="Blog-draft-tag">Draft</span>}
                  {canEdit && (
                      <button type="button" className="Editor-open" onClick={() => setEditing(true)}>
                        Edit
                      </button>
                  )}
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
