import React from 'react';

// List of programming languages
const languages = {
  javascript: 'JavaScript',
  go: 'Go',
  c: 'C',
  css: 'CSS',
  java: 'Java',
  python: 'Python',
  ocaml: 'Ocaml',
  ruby: 'Ruby',
};

const LanguagePicker = ({ updateLanguage, language }) => {
  return (
    <div className="language-pickers">
      {Object.entries(languages).map(([id, lang], index) => {
        const isActive = id === language;

        return (
          <span key={id}>
            <a
              className={`language-picker ${isActive ? 'active' : ''}`}
              title={`Search issues in project written in ${lang}`}
              id={id}
              role="button" // accessibility improvement
              onClick={(e) => updateLanguage(e.target.id)}
            >
              {lang}
            </a>
            {index < Object.keys(languages).length - 1 && (
              <span className="separator">{' // '}</span>
            )}
          </span>
        );
      })}
    </div>
  );
};

export default LanguagePicker;
