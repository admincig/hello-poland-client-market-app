import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { RefreshControl } from 'react-native';
import { Content } from 'native-base';
import ListHeader from './list-header';
import ListItems from './list-items';
import { styles } from './styles.common';
import i18n from '../i18n/pl';

class SightEventsList extends Component {
  state = {
    isReady: false
  };

  componentDidMount() {
    this.fetchSightEventsList();
    this.setHeaderTitle(i18n.title);
  }

  fetchSightEventsList = (...args) => {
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
      sightEvents,
    } = this.props;

    return (
      <Content
        contentContainerStyle={styles.content}
        refreshControl={(
          <RefreshControl
            refreshing={false}
            onRefresh={this.fetchSightEventsList}
          />
        )}
      >
        <ListHeader
          clearHandler={clearSearchResults}
          fetchHandler={fetchSearchResults}
        />
        <ListItems
          fetchList={this.fetchSightEventsList}
          items={sightEvents || []}
        />
      </Content>
    );
  }
}

SightEventsList.propTypes = {
  clearSearchResults: PropTypes.func.isRequired,
  sightEvents: PropTypes.arrayOf(PropTypes.object),
  fetchList: PropTypes.func.isRequired,
  fetchSearchResults: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

SightEventsList.defaultProps = {
  sightEvents: [],
};

export default SightEventsList;
