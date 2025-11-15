// src/components/Grammar.js
import React from 'react';
import './Grammar.css';

const Grammar = () => {
  return (
    <div className="grammar-container">
      <h1>Grammar Lessons</h1>
      <ul>
        <li>
          <h3>Present Tense</h3>
          <p>Learn how to conjugate verbs in the present tense.</p>
        </li>
        <li>
          <h3>Past Tense</h3>
          <p>Learn how to conjugate verbs in the past tense.</p>
        </li>
        <li>
          <h3>Future Tense</h3>
          <p>Learn how to conjugate verbs in the future tense.</p>
        </li>
      </ul>
    </div>
  );
};

export default Grammar;
