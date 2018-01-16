import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Content } from 'native-base';
import ListHeader from './list-header';
import ListItems from './list-items';
import {styles} from "./styles.common";

class SightsList extends Component {
  state = {
    isReady: false
  };

  componentWillMount() {
    this.fetchItems();
  }

  fetchItems = () => {
    this.props.fetchList();
  };

  render() {
    const { baseURL, clearSearchResults, fetchList, fetchSearchResults, sights } = this.props;

    return (
      <Content contentContainerStyle={styles.content}>
        <ListHeader
          clearHandler={clearSearchResults}
          fetchHandler={fetchSearchResults}
        />
        <ListItems
          baseURL={baseURL}
          fetchList={fetchList}
          items={sights}
        />
      </Content>
    );
  }
}

SightsList.propTypes = {
  baseURL: PropTypes.string.isRequired,
  clearSearchResults: PropTypes.func.isRequired,
  sights: PropTypes.arrayOf(PropTypes.object).isRequired,
  fetchList: PropTypes.func.isRequired,
  fetchSearchResults: PropTypes.func.isRequired,
};

export default SightsList;
