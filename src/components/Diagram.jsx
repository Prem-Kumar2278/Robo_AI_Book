import React from 'react';
import clsx from 'clsx';
import styles from './Diagram.module.css';

/**
 * Component for displaying diagrams and architecture sketches
 */
function Diagram({ src, alt, caption, className }) {
  return (
    <div className={clsx('diagram-container', styles.diagram, className)}>
      <img src={src} alt={alt} style={{ maxWidth: '100%', height: 'auto' }} />
      {caption && <p className={styles.caption}>{caption}</p>}
    </div>
  );
}

export default Diagram;