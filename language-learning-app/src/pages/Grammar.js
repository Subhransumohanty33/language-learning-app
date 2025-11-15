// src/pages/Grammar.js
import React from 'react';
import { useParams } from 'react-router-dom';
import Grammar from '../components/Grammar';

const GrammarPage = () => {
  const { languageCode } = useParams();

  return (
    <div>
      <Grammar language={languageCode} />
    </div>
  );
};

export default GrammarPage;
