import React from 'react';
import styles from './CohortDetails.module.css';

const cohorts = [
  {
    id: 1,
    name: 'React Fundamentals - Batch 1',
    trainer: 'Alice Johnson',
    startDate: '2024-01-15',
    status: 'Ongoing',
    coach: 'Mark Spencer',
    batchSize: 25
  },
  {
    id: 2,
    name: 'Java Full Stack - Batch 3',
    trainer: 'Robert Smith',
    startDate: '2023-09-10',
    status: 'Completed',
    coach: 'Laura Brown',
    batchSize: 30
  },
  {
    id: 3,
    name: 'Angular Advanced - Batch 2',
    trainer: 'Priya Patel',
    startDate: '2024-03-01',
    status: 'Ongoing',
    coach: 'David Lee',
    batchSize: 20
  },
  {
    id: 4,
    name: 'Node.js Backend - Batch 5',
    trainer: 'Carlos Rivera',
    startDate: '2023-06-20',
    status: 'Completed',
    coach: 'Susan White',
    batchSize: 18
  }
];

function CohortDetails() {
  return (
    <div>
      {cohorts.map(cohort => (
        <div key={cohort.id} className={styles.box}>
          <h3 style={{ color: cohort.status === 'Ongoing' ? 'green' : 'blue' }}>
            {cohort.name}
          </h3>
          <dl>
            <dt>Trainer</dt>
            <dd>{cohort.trainer}</dd>
            <dt>Start Date</dt>
            <dd>{cohort.startDate}</dd>
            <dt>Status</dt>
            <dd>{cohort.status}</dd>
            <dt>Coach</dt>
            <dd>{cohort.coach}</dd>
            <dt>Batch Size</dt>
            <dd>{cohort.batchSize}</dd>
          </dl>
        </div>
      ))}
    </div>
  );
}

export default CohortDetails;
