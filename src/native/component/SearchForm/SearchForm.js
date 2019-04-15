import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import _isEqual from 'lodash/isEqual';
import { View } from 'native-base';
import theme from '../../services/native-base-theme/variables/platform';
import FilterToggleButton from './FilterToggleButton';
import LocationPicker from './LocationPicker';
import SearchQueryField from './SearchQueryField';

const styles = StyleSheet.create({
  root: {
    marginVertical: theme.listItemPadding,
  },
  altBackground: {
    backgroundColor: '#f6f6f6',
    borderRadius: 5,
  },
  queryWrapper: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 100,
  },
  filterButton: {
    marginLeft: 10,
    marginRight: 3,
  },
  filtersWrapper: {
    padding: 10,
  },
});

class SearchForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      activeFilters: null,
      city: '',
      filtersOpen: false,
      searchQuery: ''
    };
  }

  componentDidUpdate(prevProps, prevState) {
    if (!_isEqual(prevState, this.state)) {
      this.handleSearch();
    }
  }

  getFiltersCount = () => {
    const { city, fromDate, toDate } = this.state;
    let counter = 0;

    if (city && city.length) {
      counter += 1;
    }

    if (fromDate) {
      counter += 1;
    }

    if (toDate) {
      counter += 1;
    }

    return counter;
  };

  clearState = () => this.setState({ searchQuery: '' });

  handleSearchQueryChange = searchQuery => this.setState({ searchQuery });

  handleClear = () => {
    const { onClear } = this.props;

    this.clearState();

    onClear();
  };

  handleCityChange = (city) => {
    const { city: prevCity } = this.state;

    if (city === prevCity) {
      return;
    }

    this.setState({ city }, this.handleSubmit);
  };

  handleSearch = () => {
    const { searchQuery } = this.state;

    if (searchQuery && searchQuery.length > 2) {
      this.handleSubmit();
    }
  };

  handleSubmit = () => {
    const { onSubmit } = this.props;
    const { city, searchQuery } = this.state;

    let params = {};

    if (city && city.length) {
      params.city = city;
    }

    if (searchQuery && searchQuery.length) {
      params.searchQuery = searchQuery;
    }

    onSubmit({ params });
  };

  toggleFilters = () => this.setState(state => ({ filtersOpen: !state.filtersOpen }));

  render() {
    const { city, filtersOpen, searchQuery } = this.state;
    const { filters, filtersProps, SearchFieldProps } = this.props;

    const filtersCount = this.getFiltersCount();
    const { cities } = filtersProps || {};

    return (
      <View style={[styles.root, filtersOpen ? styles.altBackground : null]}>
        <View style={styles.queryWrapper}>
          <SearchQueryField
            {...SearchFieldProps}
            value={searchQuery}
            onChange={this.handleSearchQueryChange}
            onClear={this.handleClear}
            onSubmit={this.handleSearch}
          />
          {filters
            ? (
              <FilterToggleButton
                active={filtersOpen}
                filtersCount={filtersCount}
                onPress={this.toggleFilters}
                style={styles.filterButton}
              />
            )
            : null
          }
        </View>
        {filters && filtersOpen
          ? (
            <View style={styles.filtersWrapper}>
              <LocationPicker items={cities} value={city} onChange={this.handleCityChange} />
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
  filtersProps: PropTypes.shape({
    cities: PropTypes.arrayOf(PropTypes.string),
  }),
  onClear: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  SearchFieldProps: PropTypes.shape({}),
};

SearchForm.defaultProps = {
  filtersProps: null,
  filters: false,
  SearchFieldProps: null,
};

export default SearchForm;
