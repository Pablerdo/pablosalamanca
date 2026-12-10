import noWhiteCollarJobsLost from './no-white-collar-jobs-lost';
import useOfKnowledgeInTheEnterprise from './use-of-knowledge-in-the-enterprise';
import { marked } from 'marked';
import { withFigures } from './figures';

// To add a post: create a file in this folder that exports
// { slug, title, date, summary, draft?, body }, where body is markdown,
// then add it to this list.
//
// Posts with `draft: true` show up under `npm start` but are left out of
// the production build, so you can preview before publishing.
const allPosts = [
  useOfKnowledgeInTheEnterprise,
  noWhiteCollarJobsLost,
];

const showDrafts = process.env.NODE_ENV !== 'production';

export const posts = allPosts
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug) {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Markdown body -> HTML, with {{figure:...}} markers swapped for their figures.
export function renderBody(markdown) {
  return marked.parse(withFigures(markdown.trim()));
}
