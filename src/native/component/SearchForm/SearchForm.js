import React, { Component, Fragment } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import _isEqual from 'lodash/isEqual';
import {Button, Text, View} from 'native-base';
import isAfter from 'date-fns/is_after';
import isBefore from 'date-fns/is_before';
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
  filtersActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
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

  getFiltersCount = (searchParams) => {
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

  clearState = () => this.setState({
    searchParams: {
      city: '',
      fromDate: null,
      searchQuery: '',
      toDate: null,
    },
  });

  handleSearchQueryChange = searchQuery => this.setState(state => ({
    searchParams: { ...state.searchParams, searchQuery },
  }), this.handleSearch);

  handleClear = () => {
    const { onClear } = this.props;

    this.clearState();

    if (onClear) {
      onClear();
    }
  };

  handleCityChange = (city) => {
    const { searchParams } = this.state;
    const { city: prevCity } = searchParams || {};

    if (city === prevCity) {
      return;
    }

    this.setState(state => ({
      searchParams: { ...state.searchParams, city },
    }), this.handleSubmit);
  };

  handleDateChange = (event) => {
    const { name, value } = event;
    const { searchParams } = this.state;
    const { fromDate, toDate } = searchParams || {};
    const nextSearchParams = { fromDate, toDate };

    if (value) {
      nextSearchParams[name] = value;

      if (name === 'fromDate' && (!toDate || isAfter(value, toDate))) {
        nextSearchParams.toDate = value;
      }

      if (name === 'toDate' && (!fromDate || isBefore(value, fromDate))) {
        nextSearchParams.fromDate = value;
      }
    } else {
      nextSearchParams.fromDate = null;
      nextSearchParams.toDate = null;
    }

    this.setState({
      searchParams: {
        ...searchParams,
        ...nextSearchParams,
      }
    }, this.handleSubmit);
  };

  handleSearch = () => {
    const { searchParams } = this.state;
    const { searchQuery } = searchParams || {};

    if (searchQuery && searchQuery.length > 2) {
      this.handleSubmit();
    }
  };

  handleSubmit = () => {
    const { onSubmit } = this.props;
    const { searchParams } = this.state;
    const { city, fromDate, searchQuery, toDate } = searchParams || {};

    const params = {};

    if (city) {
      params.city = city;
    }

    if (searchQuery) {
      params.searchQuery = searchQuery;
    }

    if (fromDate && toDate) {
      params.fromDate = fromDate;
      params.toDate = toDate;
    }

    onSubmit({ params });
  };

  toggleFilters = () => this.setState(state => ({ filtersOpen: !state.filtersOpen }));

  render() {
    const { filtersOpen, searchParams } = this.state;
    const { filters, filtersProps, SearchFieldProps } = this.props;

    const searchParamsCount = this.getFiltersCount(searchParams);
    const { city, fromDate, toDate, searchQuery } = searchParams || {};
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
                label={searchParamsCount}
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
                  value={fromDate}
                />
                <View style={styles.dateSpacer} />
                <FilterDatePicker
                  name="toDate"
                  onChange={this.handleDateChange}
                  placeholder="Do kiedy"
                  PickerModalProps={{
                    headerBackButtonText: 'Anuluj',
                    headerSelectButtonText: 'Wybierz',
                    iosHeader: 'Do kiedy'
                  }}
                  value={toDate}
                />
              </View>
              <View style={styles.filtersActions}>
                <Button transparent onPress={this.handleClear}>
                  <Text>Wyczyść filtry</Text>
                </Button>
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
