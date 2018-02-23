import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {
  actions as ticketActions,
  selectors as ticketSelectors
} from '../../../shared/redux/tickets';
import Layout from '../../container/layout';
import ViewComponent from './component/tickets-view';

const mapStateToProps = (state, { match: { params }}) => ({
  barcodes: ticketSelectors.getBarcodesByTicketId(state, params.id),
  isConnected: state.network.isConnected,
  ticket: ticketSelectors.getTicketById(state, params.id),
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
