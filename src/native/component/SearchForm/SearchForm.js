import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import _isEqual from 'lodash/isEqual';
import { Text, View } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import SearchQueryField from './SearchQueryField';

const styles = StyleSheet.create({
  icon: {
    color: 'rgba(0, 0, 0, 0.2)',
    marginLeft: 10,
  },
  iconActive: {
    color: '#4A596E',
  },
  queryWrapper: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

class SearchForm extends Component {
  state = {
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
    const { filtersOpen, searchQuery } = this.state;
    const { filters, SearchFieldProps } = this.props;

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
          {filters
            ? (
              <Icon
                name='filter'
                onPress={this.toggleFilters}
                size={20}
                style={[styles.icon, filtersOpen ? styles.iconActive : null]}
              />
            )
            : null
          }
        </View>
        {filters && filtersOpen
          ? (
            <View>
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
