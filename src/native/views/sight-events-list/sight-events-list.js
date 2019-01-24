import { compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors,
} from '@hello-poland/commons/redux/sightEvents';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/sight-events-list';

const mapStateToProps = state => ({
  sightEvents: sightEventsSelectors.getSightEvents(state),
});

const mapDispatchToProps = {
  clearSearchResults: sightEventsActions.clearSearchResults,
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
