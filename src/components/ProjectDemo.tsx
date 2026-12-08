import { useState } from 'react';
import type { DemoItem } from '../data/projects';

const base = import.meta.env.BASE_URL;

/** One screenshot or recording. A file that fails to load becomes a placeholder slot in dev. */
function Shot({ item }: { item: DemoItem }) {
  const [missing, setMissing] = useState(false);
  if (missing && !import.meta.env.DEV) return null;

  return (
    <figure className="demo__shot">
      {missing ? (
        <div className="demo__slot">
          <span>{item.kind === 'video' ? 'Video' : 'Image'} goes here</span>
          <code>public/{item.src}</code>
        </div>
      ) : item.kind === 'video' ? (
        <video
          className="demo__media"
          src={`${base}${item.src}`}
          poster={item.poster ? `${base}${item.poster}` : undefined}
          controls
          playsInline
          preload="metadata"
          aria-label={item.alt}
          onError={() => setMissing(true)}
        />
      ) : (
        <a href={`${base}${item.src}`} target="_blank" rel="noreferrer" className="demo__link">
          <img
            className="demo__media"
            src={`${base}${item.src}`}
            alt={item.alt}
            loading="lazy"
            onError={() => setMissing(true)}
          />
        </a>
      )}
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  );
}

export function ProjectDemo({ items }: { items: DemoItem[] }) {
  const [lead, ...rest] = items;
  return (
    <div className={`demo ${rest.length ? '' : 'demo--single'}`}>
      <Shot item={lead} />
      {rest.length > 0 && (
        <div className="demo__rest">
          {rest.map((item) => (
            <Shot key={item.src} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
