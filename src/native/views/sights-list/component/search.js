import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Input, Item } from 'native-base';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import i18n from '../locale/pl';
import { styles } from './styles.common';

class Search extends Component {
  state = {
    searchQuery: '',
  };

  componentWillUpdate(nextProps, nextState) {
    const { searchQuery: prevValue } = this.state;
    const { searchQuery: nextValue } = nextState;

    if (prevValue !== nextValue) {
      this.fetchResults(nextValue);
    }
  }

  handleChangeText = (searchQuery) => {
    this.setState({
      searchQuery,
    });
  };

  handleClear = () => {
    const { clearHandler } = this.props;

    this.setState({
      searchQuery: '',
    });

    clearHandler();
  };

  fetchResults = (searchQuery) => {
    const { fetchHandler } = this.props;
    if (searchQuery && searchQuery.length > 2) {
      const options = {
        searchQuery,
      };

      fetchHandler(options);
    }
  };

  handleSearch = () => {
    const { searchQuery } = this.state;

    this.fetchResults(searchQuery);
  };

  render() {
    const { searchQuery } = this.state;

    return (
      <View>
        <Item
          regular
          style={styles.search}>
          <Icon
            name='search'
            onPress={this.handleSearch}
            size={20}
            style={styles.searchIcon}
          />
          <Input
            onChangeText={(text) => this.handleChangeText(text)}
            placeholder={i18n.search}
            placeholderTextColor='rgba(0, 0, 0, 0.5)'
            style={styles.searchText}
            value={searchQuery}
          />
          {searchQuery.length ?
            <Icon
              name='x'
              onPress={this.handleClear}
              size={20}
              style={styles.closeIcon}
            />
            :
            null
          }
        </Item>
      </View>
    );
  }
}

Search.propTypes = {
  clearHandler: PropTypes.func.isRequired,
  fetchHandler: PropTypes.func.isRequired,
};

export default Search;
