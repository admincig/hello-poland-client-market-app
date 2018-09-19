import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as cartSelectors } from '@hello-poland/commons/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import CartButton from './component/cart-button'

const mapStateToProps = state => ({
  quantity: cartSelectors.getTicketsQuantity(state),
  viewConfig: configSelectors.getViewByName(state, 'CartView'),
});

export default compose(
  connect(
    mapStateToProps,
  ),
)(CartButton);
