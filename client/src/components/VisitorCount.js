import React, { useEffect, useState } from 'react';
import './VisitorCount.css';

const NAMESPACE = 'saimasiddiqui-portfolio';
const KEY = 'visits';

const VisitorCount = () => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('portfolio_counted');
    const endpoint = hasVisited
      ? `https://abacus.jasoncameron.dev/get/${NAMESPACE}/${KEY}`
      : `https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY}`;

    fetch(endpoint)
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.value === 'number') {
          setCount(data.value);
          if (!hasVisited) {
            sessionStorage.setItem('portfolio_counted', '1');
          }
        }
      })
      .catch(() => {
        // Counter is optional; fail silently.
      });
  }, []);

  return (
    <p className="visitor-count" aria-label="Portfolio visit count" title="Portfolio visits">
      <svg
        className="visitor-icon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
        <circle cx="12" cy="12" r="2.7" />
      </svg>
      <span className="visitor-label">
        {count !== null ? count.toLocaleString() : '—'} visits
      </span>
    </p>
  );
};

export default VisitorCount;
