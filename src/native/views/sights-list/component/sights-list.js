import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { RefreshControl } from 'react-native';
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
    this.setHeaderTitle('');
  }

  fetchItems = () => {
    this.props.fetchList();
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    const {
      clearSearchResults,
      fetchList,
      fetchSearchResults,
      sights,
    } = this.props;

    return (
      <Content
        contentContainerStyle={styles.content}
        refreshControl={(
          <RefreshControl
            refreshing={false}
            onRefresh={this.fetchItems}
          />
        )}
      >
        <ListHeader
          clearHandler={clearSearchResults}
          fetchHandler={fetchSearchResults}
        />
        <ListItems
          fetchList={fetchList}
          items={sights || []}
        />
      </Content>
    );
  }
}

SightsList.propTypes = {
  clearSearchResults: PropTypes.func.isRequired,
  sights: PropTypes.arrayOf(PropTypes.object),
  fetchList: PropTypes.func.isRequired,
  fetchSearchResults: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

SightsList.defaultProps = {
  sights: [],
};

export default SightsList;
