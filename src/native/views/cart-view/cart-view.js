import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as cartActions,
  selectors as cartSelectors,
} from '../../../shared/redux/cart';
import {
  actions as sightEventsActions,
  selectors as sightEventssSelectors
} from '@hello-poland/commons/redux/sightEvents';
import Layout from '../../container/layout';
import ViewComponent from './component/cart-view';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).public.axios.baseURL,
  orderViewConfig: configSelectors.getViewByName(state, 'OrderView'),
  isConnected: state.network.isConnected,
  recommended: sightEventssSelectors.getSightEvents(state),
  sightEvent: sightEventssSelectors.getSightEvent(state),
  ticketEntries: cartSelectors.getTicketEntries(state),
  tickets: cartSelectors.getSightEntriesAsTickets(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    deleteSightEntries: cartActions.deleteSightEntries,
    fetchRecommended: sightEventsActions.fetchList,
    fetchSightEvent: sightEventsActions.fetchItem,
    setTitle: headerActions.setTitle,
    updateSightEntries: cartActions.updateSightEntries,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    footer: true,
  }),
)(ViewComponent);
