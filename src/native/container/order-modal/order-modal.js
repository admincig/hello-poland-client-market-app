import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as orderActions,
  selectors as orderSelectors,
} from '../../../shared/redux/order';
import ViewComponent from './component/order-modal';

const mapStateToProps = state => ({
  // user: userSelectors.getProfile(state),
  order: orderSelectors.getOrder(state),
  orderError: orderSelectors.getError(state),
  orderHash: orderSelectors.getHash(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    sendOrder: orderActions.sendOrder,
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
