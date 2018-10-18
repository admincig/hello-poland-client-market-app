import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { RefreshControl } from 'react-native';
import { Content } from 'native-base';
import ListHeader from './list-header';
import ListItems from './list-items';
import { styles } from './styles.common';
import i18n from '../i18n/pl';

class SightsList extends Component {
  state = {
    isReady: false
  };

  componentDidMount() {
    this.fetchSightsList();
    this.setHeaderTitle(i18n.title);
  }

  fetchSightsList = (...args) => {
    this.props.fetchList(...args);
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    const {
      clearSearchResults,
      fetchSearchResults,
      sights,
    } = this.props;

    return (
      <Content
        contentContainerStyle={styles.content}
        refreshControl={(
          <RefreshControl
            refreshing={false}
            onRefresh={this.fetchSightsList}
          />
        )}
      >
        <ListHeader
          clearHandler={clearSearchResults}
          fetchHandler={fetchSearchResults}
        />
        <ListItems
          fetchList={this.fetchSightsList}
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
