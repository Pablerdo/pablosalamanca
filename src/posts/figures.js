import knowledgeContinuum from './diagrams/knowledge-continuum';

// Figures that a post can drop in with a line like:
//
//   {{figure:knowledge-continuum}}
//
// The marker must sit on its own line, with blank lines around it.
const figures = {
  'knowledge-continuum': knowledgeContinuum,
};

export function withFigures(markdown) {
  return markdown.replace(/^\{\{figure:([a-z0-9-]+)\}\}$/gm, (marker, name) => figures[name] ?? marker);
}
