import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import { actions as orderActions } from '../../../shared/redux/order';
import {
  actions as cartActions,
  selectors as cartSelectors,
} from '../../../shared/redux/cart';
import {
  actions as sightsActions,
  selectors as sightsSelectors
} from '../../../shared/redux/sights';
import Layout from '../../container/layout';
import CartView from './component/cart-view';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
  ticketsListConfig: configSelectors.getViewByName(state, 'TicketsList'),
  isConnected: state.network.isConnected,
  recommended: sightsSelectors.getSights(state),
  sight: sightsSelectors.getSight(state),
  sightEntries: cartSelectors.getSightEntries(state),
  ticketEntries: cartSelectors.getTicketEntries(state),
  tickets: cartSelectors.getSightEntriesAsTickets(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearOrder: orderActions.clearOrder,
    clearSightEntries: cartActions.clearSightEntries,
    deleteSightEntries: cartActions.deleteSightEntries,
    fetchRecommended: sightsActions.fetchList,
    fetchSight: sightsActions.fetchItem,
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
)(CartView);
