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
    this.fetchFiltersConfig();
    this.fetchSightEventsList();
    this.setHeaderTitle(i18n.title);
  }

  fetchFiltersConfig = () => {
    const { fetchFilters } = this.props;

    fetchFilters();
  };

  fetchSightEventsList = (...args) => {
    this.props.fetchList(...args);
  };

  fetchSearchResults = (searchParams) => {
    const { fetchSearchResults } = this.props;

    if (fetchSearchResults) {
      fetchSearchResults(searchParams);
    }
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    const {
      clearSearchResults, filters, sightEvents,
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
          onClear={clearSearchResults}
          onSubmit={this.fetchSearchResults}
          filters={filters}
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
  fetchFilters: PropTypes.func.isRequired,
  fetchList: PropTypes.func.isRequired,
  fetchSearchResults: PropTypes.func.isRequired,
  filters: PropTypes.shape({}).isRequired,
  setTitle: PropTypes.func.isRequired,
};

SightEventsList.defaultProps = {
  sightEvents: [],
};

export default SightEventsList;
