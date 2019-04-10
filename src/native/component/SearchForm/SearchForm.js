import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import _isEqual from 'lodash/isEqual';
import { Text, View } from 'native-base';
import SearchQueryField from './SearchQueryField';
import FilterToggleButton from './FilterToggleButton';

const styles = StyleSheet.create({
  queryWrapper: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filtersWrapper: {
    backgroundColor: '#f6f6f6',
    borderRadius: 5,
    padding: 5,
  },
});

class SearchForm extends Component {
  state = {
    activeFilters: null,
    filtersOpen: false,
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

  toggleFilters = () => this.setState(state => ({ filtersOpen: !state.filtersOpen }));

  render() {
    const { activeFilters, filtersOpen, searchQuery } = this.state;
    const { filters, SearchFieldProps } = this.props;

    const filtersCount = Object.keys(activeFilters || { x: 1 }).length;
    return (
      <View>
        <View style={styles.queryWrapper}>
          <SearchQueryField
            {...SearchFieldProps}
            value={searchQuery}
            onChange={this.handleSearchQueryChange}
            onClear={this.handleClear}
            onSubmit={this.handleSearch}
          />
          <FilterToggleButton active={filtersOpen} filtersCount={filtersCount} onPress={this.toggleFilters} />
        </View>
        {filters && filtersOpen
          ? (
            <View style={styles.filtersWrapper}>
              <Text>woot</Text>
            </View>
          )
          : null
        }
      </View>
    )
  }
}

SearchForm.propTypes = {
  filters: PropTypes.bool,
  onClear: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  SearchFieldProps: PropTypes.shape({}),
};

SearchForm.defaultProps = {
  filters: false,
  SearchFieldProps: null,
};

export default SearchForm;
