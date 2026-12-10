import { useCallback, useEffect, useMemo, useState } from 'react';
import { renderBody, formatDate } from '../posts';

// Local-only editor for a blog post: markdown on the left, live preview on
// the right. Save writes the post file through the dev server
// (src/setupProxy.js), and the page hot-reloads with the saved version.
// Every keystroke is also kept in the browser (localStorage), so unsaved
// edits survive closing the editor, a reload, or a crash, until you save.
const backupKey = (slug) => `post-draft:${slug}`;

function readBackup(slug) {
  try {
    return JSON.parse(localStorage.getItem(backupKey(slug)));
  } catch (err) {
    return null;
  }
}

export default function PostEditor({ post, onClose }) {
  const fromFile = {
    title: post.title,
    date: post.date,
    summary: post.summary,
    body: post.body.trim(),
  };
  const backup = readBackup(post.slug);
  const restored = backup && JSON.stringify(backup) !== JSON.stringify(fromFile);
  const [draft, setDraft] = useState(restored ? backup : fromFile);
  const [saved, setSaved] = useState(fromFile);
  const [status, setStatus] = useState(restored ? 'Restored your unsaved edits' : '');

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const html = useMemo(() => renderBody(draft.body), [draft.body]);
  const set = (field) => (event) => setDraft((d) => ({ ...d, [field]: event.target.value }));

  // Keep the browser backup in step with the draft.
  useEffect(() => {
    if (dirty) localStorage.setItem(backupKey(post.slug), JSON.stringify(draft));
    else localStorage.removeItem(backupKey(post.slug));
  }, [draft, dirty, post.slug]);

  const save = useCallback(async () => {
    setStatus('Saving…');
    try {
      const res = await fetch(`/__dev/posts/${post.slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Dev-Editor': '1' },
        body: JSON.stringify(draft),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setSaved(draft);
      setStatus(`Saved to ${data.file}`);
      return true;
    } catch (err) {
      setStatus(`Not saved: ${err.message}`);
      return false;
    }
  }, [draft, post.slug]);

  // Done saves first, and only closes if the save worked.
  const done = async () => {
    if (!dirty || (await save())) onClose();
  };

  // Cmd+S / Ctrl+S saves.
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 's') {
        event.preventDefault();
        save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [save]);

  // Warn before closing the tab with unsaved changes.
  useEffect(() => {
    if (!dirty) return undefined;
    const onBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  return (
      <div className="Editor">
        <div className="Editor-toolbar">
          <span className="Editor-badge">Local editor</span>
          <span className="Editor-status">{dirty ? 'Unsaved changes' : status || 'No changes'}</span>
          <button type="button" className="Editor-button" onClick={done}>{dirty ? 'Save & close' : 'Done'}</button>
          <button type="button" className="Editor-button Editor-button-primary" onClick={save} disabled={!dirty}>
            Save <span className="Editor-shortcut">⌘S</span>
          </button>
        </div>

        <div className="Editor-columns">
          <div className="Editor-source">
            <label className="Editor-label">
              Title
              <input className="Editor-input" value={draft.title} onChange={set('title')} />
            </label>
            <div className="Editor-row">
              <label className="Editor-label Editor-label-date">
                Date
                <input className="Editor-input" type="date" value={draft.date} onChange={set('date')} />
              </label>
              <label className="Editor-label Editor-label-grow">
                Summary (shown on the Blog list)
                <input className="Editor-input" value={draft.summary} onChange={set('summary')} />
              </label>
            </div>
            <label className="Editor-label Editor-label-body">
              Text (Markdown: *italic*, **bold**, [link](https://…), ## Heading, 1. list)
              <textarea
                  className="Editor-textarea"
                  value={draft.body}
                  onChange={set('body')}
                  spellCheck
              />
            </label>
            <p className="Editor-hint">
              A line like <code>{'{{figure:knowledge-continuum}}'}</code> places the diagram. Keep it on its own line.
            </p>
          </div>

          <div className="Editor-preview">
            <p className="Blog-date">{draft.date && formatDate(draft.date)}</p>
            <h1 className="Blog-post-title">{draft.title}</h1>
            <div className="Blog-post-body" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </div>
      </div>
  );
}
