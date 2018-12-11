import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {
  actions as ticketActions,
  selectors as ticketSelectors
} from '../../../shared/redux/tickets';
import Layout from '../../container/layout';
import ViewComponent from './component/tickets-view';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';

const mapStateToProps = (state, { match: { params }}) => ({
  barcodes: ticketSelectors.getBarcodesByTicketId(state, params.id),
  isAuthenticated: profileSelectors.isAuthenticated(state),
  isConnected: state.network.isConnected,
  loginViewConfig: configSelectors.getViewByName(state, 'AccountLoginView'),
  ticket: ticketSelectors.getTicketById(state, params.id),
  ticketsListConfig: configSelectors.getViewByName(state, 'TicketsList'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchTicketItem: ticketActions.fetchTicketItem,
    setBarcode: ticketActions.setBarcode,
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
