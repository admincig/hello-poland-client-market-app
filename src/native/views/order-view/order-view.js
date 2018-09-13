import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as orderActions,
  selectors as orderSelectors,
} from '@hello-poland/commons/redux/order';
import {
  actions as cartActions,
  selectors as cartSelectors
} from '@hello-poland/commons/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import ViewComponent from './component/order-view';
import Layout from '../../container/layout';

const mapStateToProps = state => ({
  cart: cartSelectors.getSightEntries(state),
  cartViewConfig: configSelectors.getViewByName(state, 'CartView'),
  entries: cartSelectors.getTicketEntries(state),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  order: orderSelectors.getOrder(state),
  orderError: orderSelectors.getError(state),
  transaction: orderSelectors.getTransaction(state),
  p24Config: configSelectors.getAppConfig(state).public.p24,
  ticketsListConfig: configSelectors.getViewByName(state, 'TicketsList'),
  user: profileSelectors.getProfile(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearOrder: orderActions.clearOrder,
    clearTransaction: orderActions.clearTransaction,
    clearSightEntries: cartActions.clearSightEntries,
    sendOrder: orderActions.sendOrder,
    sendOrderCancel: orderActions.sendOrderCancel,
    setTitle: headerActions.setTitle,
    updateDetails: orderActions.updateDetails,
    updateEntries: orderActions.updateEntries,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    footer: true,
  }),
)(ViewComponent);
