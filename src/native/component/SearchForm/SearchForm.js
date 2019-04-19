import React, { Component, Fragment } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import _isEqual from 'lodash/isEqual';
import { View } from 'native-base';
import theme from '../../services/native-base-theme/variables/platform';
import FilterDatePicker from './FilterDatePicker';
import FilterToggleButton from './FilterToggleButton';
import LocationPicker from './LocationPicker';
import SearchQueryField from './SearchQueryField';

const styles = StyleSheet.create({
  root: {
    marginVertical: theme.listItemPadding,
  },
  altBackground: {
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
  },
  dateSpacer: {
    width: 8,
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
  filtersRow: {
    padding: 10,
  },
  spreadHorizontal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

class SearchForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      activeFilters: null,
      filtersOpen: false,
      searchParams: {
        city: '',
        fromDate: null,
        searchQuery: '',
        toDate: null,
      },
    };
  }

  componentDidUpdate(prevProps, prevState) {
    const { searchParams: prevSearchParams } = prevState;
    const { searchParams } = this.state;

    if (!_isEqual(searchParams, prevSearchParams)) {
      this.handleSearch(searchParams);
    }
  }

  getFiltersCount = () => {
    const { searchParams } = this.state;
    let counter = 0;

    if (searchParams.city && searchParams.city.length) {
      counter += 1;
    }

    if (searchParams.fromDate) {
      counter += 1;
    }

    if (searchParams.toDate) {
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

  handleDateChange = (event) => {
    const { name, value } = event;

    this.setState(state => ({
      searchParams: {
        ...state.searchParams,
        [name]: value,
      }
    }))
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
            <Fragment>
              <View style={styles.filtersRow}>
                <LocationPicker items={cities} value={city} onChange={this.handleCityChange} />
              </View>
              <View style={[styles.filtersRow, styles.spreadHorizontal]}>
                <FilterDatePicker
                  name="fromDate"
                  onChange={this.handleDateChange}
                  placeholder="Od kiedy"
                  PickerModalProps={{
                    headerBackButtonText: 'Anuluj',
                    headerSelectButtonText: 'Wybierz',
                    iosHeader: 'Od kiedy'
                  }}
                />
                <View style={styles.dateSpacer}/>
                <FilterDatePicker
                  name="toDate"
                  onChange={this.handleDateChange}
                  placeholder="Do kiedy"
                  PickerModalProps={{
                    headerBackButtonText: 'Anuluj',
                    headerSelectButtonText: 'Wybierz',
                    iosHeader: 'Do kiedy'
                  }}
                />
              </View>
            </Fragment>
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
