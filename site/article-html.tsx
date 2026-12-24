import { LOGOS, LOGO_ROWS } from '@/site/article-logos';
import { Spot, type SpotName } from '@/site/spots';

const MARKER = /<!--(spot|logos):([a-z-]+)-->/g;

type Piece =
  | { type: 'html'; html: string }
  | { type: 'spot'; name: string }
  | { type: 'logos'; row: string };

function splitHtml(html: string): Piece[] {
  const pieces: Piece[] = [];
  let last = 0;
  for (const match of html.matchAll(MARKER)) {
    if (match.index > last) pieces.push({ type: 'html', html: html.slice(last, match.index) });
    pieces.push(match[1] === 'spot' ? { type: 'spot', name: match[2] } : { type: 'logos', row: match[2] });
    last = match.index + match[0].length;
  }
  if (last < html.length) pieces.push({ type: 'html', html: html.slice(last) });
  return pieces;
}

/**
 * Renders article markdown HTML. `<!--spot:name-->` comments become the site's
 * hand-drawn spot illustrations; `<!--logos:row-->` becomes a row of brand marks.
 * Anything else passes through unchanged.
 */
export function ArticleHtml({ html }: { html: string }) {
  const pieces = splitHtml(html);
  return (
    <>
      {pieces.map((piece, i) => {
        if (piece.type === 'html') {
          return <div key={i} dangerouslySetInnerHTML={{ __html: piece.html }} />;
        }
        if (piece.type === 'spot') {
          return (
            <figure key={i} className="article-spot" aria-hidden="true">
              <Spot name={piece.name as SpotName} />
            </figure>
          );
        }
        const row = LOGO_ROWS[piece.row];
        if (!row) return null;
        return (
          <ul key={i} className="article-logos">
            {row.map((slug) => {
              const logo = LOGOS[slug];
              if (!logo) return null;
              return (
                <li key={slug}>
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d={logo.d} fill={logo.hex ? `#${logo.hex}` : 'currentColor'} />
                  </svg>
                  <span>{logo.title}</span>
                </li>
              );
            })}
          </ul>
        );
      })}
    </>
  );
}
