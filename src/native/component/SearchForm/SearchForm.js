import React, { Component } from 'react';
import PropTypes from 'prop-types';
import _isEqual from 'lodash/isEqual';
import SearchQueryField from './SearchQueryField';

class SearchForm extends Component {
  state = {
    searchQuery: '',
  };

  componentDidUpdate(prevProps, prevState) {
    if (!_isEqual(prevState, this.state)) {
      this.handleSearch();
    }
  }

  clearState = () => this.setState({ searchQuery: '' });

  handleSearchQueryChange = searchQuery => this.setState({ searchQuery });

  handleClear = () => {
    const { onClear } = this.props;

    this.clearState();

    onClear();
  };

  handleSearch = () => {
    const {searchQuery} = this.state;

    if (searchQuery && searchQuery.length > 2) {
      this.handleSubmit(this.state);
    }
  };

  handleSubmit = (data) => {
    const { onSubmit } = this.props;

    onSubmit({ data });
  };

  render() {
    const { searchQuery } = this.state;
    const { SearchFieldProps } = this.props;

    return (
      <SearchQueryField
        {...SearchFieldProps}
        value={searchQuery}
        onChange={this.handleSearchQueryChange}
        onClear={this.handleClear}
        onSubmit={this.handleSearch}
      />
    )
  }
}

SearchForm.propTypes = {
  onClear: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  SearchFieldProps: PropTypes.shape({}),
};

SearchForm.defaultProps = {
  SearchFieldProps: null,
};

export default SearchForm;
