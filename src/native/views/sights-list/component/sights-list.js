import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Content } from 'native-base';
import Loader from '../../../component/loader/loader';
import ListHeader from './list-header';
import ListItems from './list-items';
import {styles} from "./styles.common";

class SightsList extends Component {
  componentWillMount() {
    this.fetchItems();
  }

  fetchItems = async () => {
    await this.props.fetchList();
  };

  render() {
    const { baseURL, clearSearchResults, fetchList, fetchSearchResults, sights } = this.props;
    const isReady = sights && sights.length;

    return (
      <Content contentContainerStyle={styles.content}>
        <ListHeader
          clearHandler={clearSearchResults}
          fetchHandler={fetchSearchResults}
        />
        {isReady ?
          <ListItems
            baseURL={baseURL}
            fetchList={fetchList}
            items={sights}
          />
          :
          <Loader />
        }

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
