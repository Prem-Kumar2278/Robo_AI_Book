import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';

const FeatureList = [
  {
    title: 'Learn Robotics',
    description: (
      <>
        Comprehensive textbook covering ROS 2, AI integration, and embodied intelligence for humanoid robotics.
      </>
    ),
  },
  {
    title: 'Hands-on Labs',
    description: (
      <>
        Practical exercises to build and understand robotic systems from the ground up.
      </>
    ),
  },
  {
    title: 'AI Integration',
    description: (
      <>
        Learn how to connect AI algorithms with physical robotic systems.
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}