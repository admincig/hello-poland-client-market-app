import { compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors
} from '@hello-poland/commons/redux/sightEvents';
import Layout from '../../container/layout';
import SightsView from './component/sight-events-view';
import i18n from './i18n/pl';

const mapStateToProps = state => ({
  cartViewConfig: configSelectors.getViewByName(state, 'CartView'),
  isConnected: state.network.isConnected,
  sightEvent: sightEventsSelectors.getSightEvent(state),
});

const mapDispatchToProps = {
  clearItem: sightEventsActions.clearItem,
  fetchItem: sightEventsActions.fetchItem,
  setTitle: headerActions.setTitle,
};

export default compose(
  withRouter,
  connect(mapStateToProps, mapDispatchToProps),
  Layout({ footer: true, title: i18n.title }),
)(SightsView);
