import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { actions as cartActions } from '../../../shared/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as sightsActions,
  selectors as sightsSelectors
} from "../../../shared/redux/sights";
import Layout from '../../container/layout';
import SightsView from './component/sights-view';
import i18n from './i18n/pl';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
  cartViewConfig: configSelectors.getViewByName(state, 'CartView'),
  isConnected: state.network.isConnected,
  sight: sightsSelectors.getSight(state),
  events: sightsSelectors.getEvents(state),
  tickets: sightsSelectors.getTickets(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    addSightEntries: cartActions.addSightEntries,
    clearItem: sightsActions.clearItem,
    fetchItem: sightsActions.fetchItem,
    setTitle: headerActions.setTitle,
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
    title: i18n.title,
  }),
)(SightsView);
