import React from 'react';

import LanguagesPicker from './LanguagesPicker';
import Results from './Results';

const PLACEHOLDER = 'search issues...';
const SORT_OPTIONS = [
  { value: 'stars-desc', label: 'Most stars' },
  { value: 'stars-asc', label: 'Fewest stars' },
  { value: 'updated-desc', label: 'Recently updated' },
  { value: 'created-desc', label: 'Newest' },
];

class Search extends React.Component {
  state = { placeholder: PLACEHOLDER, value: '', dirty: false };

  resolveQuery = () => (this.state.dirty ? this.state.value : this.props.query);

  submitSearchEvent = event => {
    if (event.key === 'Enter') {
      this.props.search({
        query: this.resolveQuery(),
        language: this.props.language,
        sort: this.props.sort,
      });
    }
  };

  componentDidMount() {
    window.addEventListener('keypress', this.submitSearchEvent);
  }
  componentWillMount() {
    window.removeEventListener('keypress', this.submitSearchEvent);
  }

  resetPlaceholder = () => this.setState({ placeholder: '' });
  setPlaceholder = () => {
    const { dirty, value } = this.state;
    if ((!dirty && !this.props.query) || (dirty && !this.state.value)) {
      this.setState({ placeholder: PLACEHOLDER });
    }
  };

  render() {
    const { search, query, language, sort } = this.props;
    return (
      <React.Fragment>
        <div id="search-bar">
          <input
            type="search"
            id="search-input"
            className="empty"
            onFocus={this.resetPlaceholder}
            onBlur={this.setPlaceholder}
            placeholder={this.state.placeholder}
            defaultValue={!this.state.dirty ? query : null}
            value={this.state.value}
            onChange={e =>
              this.setState({ dirty: true, value: e.target.value })}
          />
          <input
            type="button"
            id="search-button"
            value="GO!"
            onClick={() =>
              search({ query: this.resolveQuery(), language, sort })}
          />
          <select
            id="sort-picker"
            value={sort}
            onChange={e =>
              search({ query: this.resolveQuery(), language, sort: e.target.value })}
          >
            {SORT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <LanguagesPicker
            updateLanguage={language =>
              search({ query: this.resolveQuery(), language, sort })}
            language={language}
          />
        </div>
        <Results query={query} language={language} sort={sort} />
      </React.Fragment>
    );
  }
}

export default Search;
