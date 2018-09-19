import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as cartActions,
  selectors as cartSelectors,
} from '@hello-poland/commons/redux/cart';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors
} from '@hello-poland/commons/redux/sightEvents';
import Layout from '../../container/layout';
import ViewComponent from './component/cart-view';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).public.axios.baseURL,
  orderViewConfig: configSelectors.getViewByName(state, 'OrderView'),
  isConnected: state.network.isConnected,
  recommended: sightEventsSelectors.getSightEvents(state),
  tickets: cartSelectors.getSightEntriesAsTickets(state),
  totalCartPrice: cartSelectors.getTotalPrice(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    deleteCartItem: cartActions.cartItemDelete,
    fetchRecommended: sightEventsActions.fetchList,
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
