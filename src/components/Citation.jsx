import React from 'react';
import clsx from 'clsx';
import styles from './Citation.module.css';

/**
 * Component for displaying APA-style citations
 */
function Citation({ authors, year, title, source, link }) {
  return (
    <div className={clsx('apa-citation', styles.citation)}>
      <p>
        {authors} ({year}). <em>{title}</em>. {source}
        {link && <a href={link}> [Link]</a>}
      </p>
    </div>
  );
}

export default Citation;