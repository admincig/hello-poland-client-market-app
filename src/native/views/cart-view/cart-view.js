import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as cartActions,
  selectors as cartSelectors
} from "../../../shared/redux/cart";
import Layout from '../../container/layout';
import CartView from './component/cart-view';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
  tickets: cartSelectors.getSightEntriesAsTickets(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({

  }),
)(CartView);
