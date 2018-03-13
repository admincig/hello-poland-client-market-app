import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as orderActions,
  selectors as orderSelectors,
} from '../../../shared/redux/order';
import { selectors as cartSelectors } from '../../../shared/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { selectors as userSelectors } from '../../../shared/redux/user';
import ViewComponent from './component/order-modal';

const mapStateToProps = state => ({
  cart: cartSelectors.getSightEntries(state),
  isAuthenticated: userSelectors.isAuthenticated(state),
  order: orderSelectors.getOrder(state),
  orderError: orderSelectors.getError(state),
  orderHash: orderSelectors.getHash(state),
  p24Config: configSelectors.getAppConfig(state).p24,
  user: userSelectors.getUser(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    sendOrder: orderActions.sendOrder,
    sendOrderCancel: orderActions.sendOrderCancel,
    updateDetails: orderActions.updateDetails,
    updateEntries: orderActions.updateEntries,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(ViewComponent);
