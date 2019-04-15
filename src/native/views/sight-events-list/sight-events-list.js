import { compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors,
} from '@hello-poland/commons/redux/sightEvents';
import {
  actions as sightEventsFiltersActions,
  selectors as sightEventsFiltersSelectors,
} from '../../../shared/redux/sightEventsFilters';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/sight-events-list';

const mapStateToProps = state => ({
  sightEvents: sightEventsSelectors.getSightEvents(state),
  filters: sightEventsFiltersSelectors.getFilters(state),
});

const mapDispatchToProps = {
  clearSearchResults: sightEventsActions.clearSearchResults,
  fetchFilters: sightEventsFiltersActions.fetchFilters,
  fetchList: sightEventsActions.fetchList,
  fetchSearchResults: sightEventsActions.fetchSearchResults,
  setTitle: headerActions.setTitle,
};

export default compose(
  connect(mapStateToProps, mapDispatchToProps),
  Layout({
    backButton: true,
    footer: true,
    shadow: false,
  }),
)(ViewComponent);
